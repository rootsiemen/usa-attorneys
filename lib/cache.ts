/**
 * Tiny module-scope TTL cache for idempotent, GET-style data reads.
 *
 * Cloudflare Workers isolates are reused across requests, so a value
 * cached here skips the Turso round trip on repeat renders handled by
 * the same isolate. Entries expire after `ttlMs`; concurrent callers
 * share one in-flight promise. Rejections are never cached, so a
 * transient DB error retries on the next call instead of sticking.
 *
 * Only wrap reads that are safe to serve a few minutes stale (public
 * attorney/blog listings). Never wrap writes or admin/editor reads.
 */

interface Entry<T> {
  promise: Promise<T>;
  expiresAt: number;
}

const store = new Map<string, Entry<unknown>>();

export function cached<T>(
  key: string,
  ttlMs: number,
  fn: () => Promise<T>
): Promise<T> {
  const now = Date.now();
  const hit = store.get(key) as Entry<T> | undefined;
  if (hit && hit.expiresAt > now) return hit.promise;
  const promise = fn().catch((e) => {
    // Do not cache failures — let the next caller retry.
    if (store.get(key)?.promise === promise) store.delete(key);
    throw e;
  });
  store.set(key, { promise, expiresAt: now + ttlMs });
  return promise;
}

/** Drops every cached entry whose key starts with `prefix`. */
export function invalidateCache(prefix: string): void {
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) store.delete(key);
  }
  // Best-effort: also drop tier-2 (Cache API) entries this isolate has
  // seen. Other isolates/PoPs keep their copies until TTL — the same
  // staleness window the in-isolate cache already has across isolates.
  for (const key of [...tier2Keys]) {
    if (key.startsWith(prefix)) {
      tier2Keys.delete(key);
      void tier2Delete(key);
    }
  }
}

/* ------------------------------------------------------------------ */
/* Tier 2: Cloudflare Cache API (caches.default)                       */
/*                                                                     */
/* The in-isolate Map above dies with the isolate, and Workers spin up */
/* fresh isolates constantly — every cold isolate used to re-run the   */
/* same Turso queries and re-parse the same markdown. caches.default  */
/* is shared by every isolate in the same Cloudflare PoP, so a value   */
/* stored there survives isolate churn. Values must be serializable    */
/* via the caller-supplied codec. Outside Workers (next start, build)  */
/* `caches` is absent and this tier silently disables itself.          */
/* ------------------------------------------------------------------ */

interface WorkersCacheStorage {
  default?: {
    match(request: string): Promise<Response | undefined>;
    put(request: string, response: Response): Promise<void>;
    delete(request: string): Promise<boolean>;
  };
}

function tier2Cache(): WorkersCacheStorage["default"] | null {
  try {
    const cs = (globalThis as { caches?: WorkersCacheStorage }).caches;
    return cs?.default ?? null;
  } catch {
    return null;
  }
}

function tier2Url(key: string): string {
  return `https://tier2-cache.internal/${encodeURIComponent(key)}`;
}

/** Tier-2 keys this isolate has read or written (for invalidation). */
const tier2Keys = new Set<string>();

async function tier2Get(key: string): Promise<string | null> {
  const cache = tier2Cache();
  if (!cache) return null;
  try {
    const res = await cache.match(tier2Url(key));
    if (!res) return null;
    tier2Keys.add(key);
    return await res.text();
  } catch {
    return null;
  }
}

async function tier2Put(
  key: string,
  body: string,
  ttlMs: number
): Promise<void> {
  const cache = tier2Cache();
  if (!cache) return;
  try {
    await cache.put(
      tier2Url(key),
      new Response(body, {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": `max-age=${Math.max(1, Math.floor(ttlMs / 1000))}`,
        },
      })
    );
    tier2Keys.add(key);
  } catch {
    // Cache API unavailable (e.g. preview) — tier 1 still applies.
  }
}

async function tier2Delete(key: string): Promise<void> {
  const cache = tier2Cache();
  if (!cache) return;
  try {
    await cache.delete(tier2Url(key));
  } catch {
    // best effort only
  }
}

export interface CacheCodec<T> {
  encode: (value: T) => string;
  decode: (raw: string) => T;
}

/** JSON codec for plain JSON-safe values (objects, arrays, primitives). */
export const jsonCodec = <T,>(): CacheCodec<T> => ({
  encode: (v) => JSON.stringify(v ?? null),
  decode: (s) => JSON.parse(s) as T,
});

/**
 * Two-tier variant of `cached()`: in-isolate Map first, then the
 * Cloudflare Cache API, then `fn`. Use for public, JSON-serializable
 * reads that are expensive to recompute (Turso listings, rendered blog
 * posts, the sitemap) so cold isolates in the same PoP skip the work.
 * Never use for user-specific, auth, admin, or write-path data.
 */
export function cachedShared<T>(
  key: string,
  ttlMs: number,
  fn: () => Promise<T>,
  codec: CacheCodec<T>
): Promise<T> {
  const now = Date.now();
  const hit = store.get(key) as Entry<T> | undefined;
  if (hit && hit.expiresAt > now) return hit.promise;
  const promise = (async (): Promise<T> => {
    const raw = await tier2Get(key);
    if (raw !== null) {
      try {
        return codec.decode(raw);
      } catch {
        // Corrupt/foreign entry — fall through and recompute.
      }
    }
    const value = await fn();
    try {
      await tier2Put(key, codec.encode(value), ttlMs);
    } catch {
      // Encoding failed — serve the value uncached at tier 2.
    }
    return value;
  })().catch((e) => {
    if (store.get(key)?.promise === promise) store.delete(key);
    throw e;
  });
  store.set(key, { promise, expiresAt: now + ttlMs });
  return promise;
}
