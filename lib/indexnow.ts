/**
 * IndexNow key. This key is public by design: IndexNow verifies site
 * ownership by fetching https://usaattorneys.company/<key>.txt and
 * comparing the body to the key submitted with URL batches, so it is
 * served openly by app/<key>.txt/route.ts. It grants no access to
 * anything else. See scripts/indexnow-submit.mjs for submissions.
 */
export const INDEXNOW_KEY = "367b2997e593c719d2593db0c237ce8475d1ba637216dd97";
