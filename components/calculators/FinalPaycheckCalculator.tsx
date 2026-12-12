"use client";

import { useState } from "react";
import { PAYCHECK_STATES } from "@/lib/paycheck-data";

type Row = (typeof PAYCHECK_STATES)[number];
type Calc = { type: string; amount?: number; unit?: string; comparison?: string };

function parseDate(v: string): Date | null {
  if (!v) return null;
  const d = new Date(`${v}T12:00:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}
function fmt(d: Date | null): string {
  return d
    ? d.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "No fixed date in statute — see rule";
}
function addBusiness(base: Date, amount: number): Date {
  const d = new Date(base);
  let left = amount;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) left--;
  }
  return d;
}
function addAmount(base: Date, amount: number, unit?: string): Date {
  const d = new Date(base);
  if (unit === "hours") d.setHours(d.getHours() + amount);
  else if (unit === "business_days" || unit === "working_days")
    return addBusiness(base, amount);
  else d.setDate(d.getDate() + amount);
  return d;
}

export function FinalPaycheckCalculator() {
  const [state, setState] = useState("California");
  const [separation, setSeparation] = useState("fired");
  const [lastDay, setLastDay] = useState("2026-12-11");
  const [nextPayday, setNextPayday] = useState("2026-12-18");
  const [ptoHours, setPtoHours] = useState("40");
  const [ptoRate, setPtoRate] = useState("25");
  const [result, setResult] = useState<{
    row: Row;
    deadline: Date | null;
    rule: string;
    ptoAmount: number;
    ptoNote: string;
  } | null>(null);

  function run(e: React.FormEvent) {
    e.preventDefault();
    const row = PAYCHECK_STATES.find((s) => s.state === state) || PAYCHECK_STATES[0];
    const last = parseDate(lastDay);
    const payday = parseDate(nextPayday);
    const quit = separation.startsWith("quit");
    const block = quit ? row.quit : row.fired_or_laid_off;
    const calc = block.calculator as unknown as Calc;
    let deadline: Date | null = null;

    if (last) {
      switch (calc.type) {
        case "immediate":
          deadline = last;
          break;
        case "fixed":
          deadline =
            quit && separation === "quit-notice" && row.state === "California"
              ? last
              : addAmount(last, calc.amount || 0, calc.unit);
          break;
        case "next_regular_payday":
        case "no_state_deadline_federal_baseline":
          deadline = payday;
          break;
        case "earlier_of": {
          const fixed = addAmount(last, calc.amount || 0, calc.unit);
          deadline = payday && payday < fixed ? payday : fixed;
          break;
        }
        case "later_of": {
          const fixed = addAmount(last, calc.amount || 0, calc.unit);
          deadline = payday && payday > fixed ? payday : fixed;
          break;
        }
        case "next_payday_minimum": {
          const min = addBusiness(last, calc.amount || 0);
          deadline = payday && payday >= min ? payday : min;
          break;
        }
        case "next_payday_capped": {
          const cap = addAmount(last, calc.amount || 0, calc.unit);
          deadline = payday && payday < cap ? payday : cap;
          break;
        }
        default:
          deadline = null;
      }
    }
    const hours = parseFloat(ptoHours) || 0;
    const rate = parseFloat(ptoRate) || 0;
    const cat = row.unused_pto_vacation.category;
    const ptoNote =
      cat === "required_by_law"
        ? "Accrued vacation/PTO payout is generally required by law in this state."
        : cat === "required_unless_clear_written_forfeiture_policy"
          ? "Payout is generally required unless a clear written forfeiture policy says otherwise — check your handbook."
          : "Payout depends on employer policy, contract, or collective bargaining agreement in this state.";
    setResult({ row, deadline, rule: block.rule, ptoAmount: hours * rate, ptoNote });
  }

  return (
    <>
      <form className="form-card" onSubmit={run}>
        <label htmlFor="fp-state">State where you worked</label>
        <select id="fp-state" value={state} onChange={(e) => setState(e.target.value)}>
          {PAYCHECK_STATES.map((s) => (
            <option key={s.abbr} value={s.state}>{s.state}</option>
          ))}
        </select>
        <label htmlFor="fp-sep">How did the job end?</label>
        <select id="fp-sep" value={separation} onChange={(e) => setSeparation(e.target.value)}>
          <option value="fired">Fired / discharged</option>
          <option value="layoff">Laid off</option>
          <option value="quit-notice">I quit — with notice</option>
          <option value="quit-no-notice">I quit — without notice</option>
        </select>
        <label htmlFor="fp-last">Last day worked</label>
        <input id="fp-last" type="date" value={lastDay} onChange={(e) => setLastDay(e.target.value)} />
        <label htmlFor="fp-payday">Next regular payday</label>
        <input id="fp-payday" type="date" value={nextPayday} onChange={(e) => setNextPayday(e.target.value)} />
        <p className="calc-field-help">Many states tie the deadline to the next regular payday — enter the payday you would have had.</p>
        <label htmlFor="fp-pto-hours">Unused vacation/PTO hours (optional)</label>
        <input id="fp-pto-hours" inputMode="decimal" value={ptoHours} onChange={(e) => setPtoHours(e.target.value)} />
        <label htmlFor="fp-pto-rate">Hourly rate ($)</label>
        <input id="fp-pto-rate" inputMode="decimal" value={ptoRate} onChange={(e) => setPtoRate(e.target.value)} />
        <button type="submit" className="btn btn-burgundy">Check My Final Paycheck Deadline</button>
      </form>

      {result && (
        <div className="calc-result" aria-live="polite">
          <p className="calc-range-label">{result.row.state} final paycheck deadline</p>
          <p className="calc-range">{fmt(result.deadline)}</p>
          <p className="calc-sub"><strong>Rule:</strong> {result.rule}</p>
          <table>
            <tbody>
              <tr><td>Unused PTO value entered</td><td>${result.ptoAmount.toLocaleString("en-US", { maximumFractionDigits: 2 })}</td></tr>
              <tr><td>PTO payout in {result.row.state}</td><td>{result.ptoNote}</td></tr>
              <tr><td>Full PTO rule</td><td>{result.row.unused_pto_vacation.rule}</td></tr>
              <tr><td>If the employer is late</td><td>{result.row.waiting_time_penalty_note}</td></tr>
              <tr><td>Statute</td><td>{result.row.statute_citation}</td></tr>
            </tbody>
          </table>
          <p className="disclaimer" style={{ margin: "12px 0" }}>
            <a href={result.row.source_url} target="_blank" rel="noopener noreferrer">
              Official / source guidance for {result.row.state}
            </a>
          </p>
          <p className="tool-disclaimer">
            Estimate only — not legal advice. Commissions, bonuses, seasonal
            work, contracts, and collective bargaining agreements can change
            the deadline. Confirm with your state labor department. Rules last
            verified December 13, 2026.
          </p>
        </div>
      )}
    </>
  );
}
