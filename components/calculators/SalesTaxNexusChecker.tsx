"use client";

import { useState } from "react";
import { NEXUS_STATES } from "@/lib/nexus-data";

type Row = (typeof NEXUS_STATES)[number];
interface Entry {
  code: string;
  direct: string;
  marketplace: string;
  transactions: string;
  physical: boolean;
}
interface Verdict {
  row: Row;
  counted: number;
  status: string;
  detail: string;
}

function num(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}
function money(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

export function SalesTaxNexusChecker() {
  const [entries, setEntries] = useState<Entry[]>([
    { code: "CA", direct: "380000", marketplace: "60000", transactions: "2400", physical: false },
    { code: "TX", direct: "220000", marketplace: "40000", transactions: "1500", physical: false },
    { code: "WA", direct: "85000", marketplace: "0", transactions: "650", physical: false },
  ]);
  const [results, setResults] = useState<Verdict[] | null>(null);

  function update(i: number, patch: Partial<Entry>) {
    setEntries(entries.map((e, j) => (j === i ? { ...e, ...patch } : e)));
  }

  function run(e: React.FormEvent) {
    e.preventDefault();
    const out: Verdict[] = entries.map((entry) => {
      const row = NEXUS_STATES.find((s) => s.code === entry.code) || NEXUS_STATES[0];
      const direct = num(entry.direct);
      const mkt = num(entry.marketplace);
      const txns = num(entry.transactions);
      const counted =
        row.marketplace_sales_counted === "included" ||
        row.marketplace_sales_counted === "included_conditional"
          ? direct + mkt
          : direct;
      if (!row.economic_nexus_applies || row.sales_threshold_usd === null) {
        return {
          row,
          counted,
          status: entry.physical ? "Physical presence — check local rules" : "No statewide threshold",
          detail: `${row.state} has no statewide sales tax / no economic nexus threshold in our table. Local taxes can still apply.`,
        };
      }
      const threshold = row.sales_threshold_usd;
      const salesMet =
        row.sales_threshold_operator === "exceeds" ? counted > threshold : counted >= threshold;
      const txnMet =
        row.transaction_threshold !== null && txns >= row.transaction_threshold;
      let met = false;
      if (row.logic === "OR") met = salesMet || txnMet;
      else if (row.logic === "AND") met = salesMet && txnMet;
      else met = salesMet;
      const approaching = !met && counted >= threshold * 0.8;
      const exactBoundary =
        counted === threshold && row.sales_threshold_operator === "uncertain";
      return {
        row,
        counted,
        status: entry.physical
          ? "Nexus likely — physical presence"
          : exactBoundary
            ? "Exactly at threshold — confirm with state"
            : met
              ? "Nexus likely — register"
              : approaching
                ? "Approaching — watch closely"
                : "Below threshold",
        detail: `Counted sales ${money(counted)} vs ${money(threshold)} threshold (${row.sales_measure} sales, ${row.measurement_period.replaceAll("_", " ")}). Marketplace sales: ${row.marketplace_sales_counted.replaceAll("_", " ")}.${
          row.transaction_threshold
            ? ` Transactions ${txns.toLocaleString()} vs ${row.transaction_threshold} (${row.logic}).`
            : ""
        }${row.notes ? ` ${row.notes}` : ""}`,
      };
    });
    setResults(out);
  }

  return (
    <>
      <form className="form-card" onSubmit={run}>
        <p className="calc-field-help">
          Add each state you ship to. Enter sales for the period that state
          measures (usually current or previous calendar year).
        </p>
        {entries.map((entry, i) => (
          <fieldset key={i} style={{ border: "1px solid var(--border, #ddd)", borderRadius: 10, padding: 12, marginBottom: 14 }}>
            <label htmlFor={`nx-state-${i}`}>State</label>
            <select id={`nx-state-${i}`} value={entry.code} onChange={(e) => update(i, { code: e.target.value })}>
              {NEXUS_STATES.map((s) => (
                <option key={s.code} value={s.code}>{s.state}</option>
              ))}
            </select>
            <label htmlFor={`nx-direct-${i}`}>Direct sales into state ($)</label>
            <input id={`nx-direct-${i}`} inputMode="decimal" value={entry.direct} onChange={(e) => update(i, { direct: e.target.value })} />
            <label htmlFor={`nx-mkt-${i}`}>Marketplace sales ($)</label>
            <input id={`nx-mkt-${i}`} inputMode="decimal" value={entry.marketplace} onChange={(e) => update(i, { marketplace: e.target.value })} />
            <label htmlFor={`nx-txn-${i}`}>Transactions</label>
            <input id={`nx-txn-${i}`} inputMode="numeric" value={entry.transactions} onChange={(e) => update(i, { transactions: e.target.value })} />
            <label style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
              <input type="checkbox" checked={entry.physical} onChange={(e) => update(i, { physical: e.target.checked })} />
              I have people, inventory, or an office there
            </label>
            {entries.length > 1 && (
              <button type="button" className="btn" onClick={() => setEntries(entries.filter((_, j) => j !== i))}>
                Remove state
              </button>
            )}
          </fieldset>
        ))}
        <button
          type="button"
          className="btn"
          onClick={() => setEntries([...entries, { code: "NY", direct: "", marketplace: "", transactions: "", physical: false }])}
        >
          + Add another state
        </button>
        <button type="submit" className="btn btn-burgundy" style={{ marginTop: 12 }}>
          Check My Nexus
        </button>
      </form>

      {results && (
        <div className="calc-result" aria-live="polite">
          <p className="calc-range-label">Economic nexus results</p>
          <table>
            <tbody>
              {results.map((r) => (
                <tr key={r.row.code}>
                  <td>
                    <strong>{r.row.state}</strong>
                    <br />{r.detail}
                  </td>
                  <td><strong>{r.status}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="tool-disclaimer">
            Estimate only — not tax advice. States count sales differently
            (gross vs retail vs taxable, marketplace in or out) and thresholds
            change. Confirm with the state revenue department before
            registering or stopping collection. Thresholds last verified
            December 13, 2026.
          </p>
        </div>
      )}
    </>
  );
}
