"use client";

import { useState } from "react";
import { money } from "@/lib/settlement";
import { TOOL_DISCLAIMER } from "@/lib/tools";

function num(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

interface LoanInputs {
  advance: number;
  monthlyRate: number; // percent per month
  upfrontFee: number;
  months: number;
  compounding: boolean;
  grossSettlement: number;
  attorneyFeePercent: number;
  caseCosts: number;
  liens: number;
}

interface LoanResult {
  inputs: LoanInputs;
  repayment: number;
  fundingCost: number;
  interestAndFees: number;
  attorneyFee: number;
  netBeforeRepayment: number;
  netToClient: number;
  percentConsumed: number;
  breakEvenGross: number | null;
  advanceShareOfGross: number;
  warnings: string[];
  steps: string[];
}

function calculate(i: LoanInputs): LoanResult {
  const r = i.monthlyRate / 100;
  const financed = i.advance + i.upfrontFee;
  const repayment = i.compounding
    ? financed * Math.pow(1 + r, i.months)
    : financed + i.advance * r * i.months;
  const fundingCost = repayment - i.advance;
  const attorneyFee = (i.grossSettlement * i.attorneyFeePercent) / 100;
  const netBeforeRepayment =
    i.grossSettlement - attorneyFee - i.caseCosts - i.liens;
  const netToClient = netBeforeRepayment - repayment;
  const percentConsumed =
    i.grossSettlement > 0 ? (repayment / i.grossSettlement) * 100 : 0;
  const advanceShareOfGross =
    i.grossSettlement > 0 ? (i.advance / i.grossSettlement) * 100 : 0;
  const keepRate = 1 - i.attorneyFeePercent / 100;
  const breakEvenGross =
    keepRate > 0 ? (repayment + i.caseCosts + i.liens) / keepRate : null;

  const warnings: string[] = [];
  if (i.grossSettlement > 0 && repayment > netBeforeRepayment) {
    warnings.push(
      "The repayment is larger than your net proceeds after the attorney fee, case costs, and liens. On these numbers the advance would consume the entire settlement — and with a non-recourse contract you could still walk away with nothing."
    );
  } else if (i.grossSettlement > 0 && netToClient < i.advance) {
    warnings.push(
      "You would keep less at settlement than the advance itself. That is the classic settlement-loan trap: the cash feels free today and eats the payout later."
    );
  }
  if (advanceShareOfGross > 20) {
    warnings.push(
      `This advance is ${advanceShareOfGross.toFixed(0)}% of your expected gross settlement. Funding companies commonly advance only a small fraction of expected value; borrowing above roughly 10–20% sharply raises the chance the repayment swallows your net.`
    );
  }
  if (i.advance > 0 && fundingCost > i.advance) {
    warnings.push(
      "The funding cost is larger than the advance itself — you would repay more than double what you received. Compare alternatives before signing."
    );
  }
  if (i.monthlyRate >= 3) {
    warnings.push(
      "A monthly rate this high compounds brutally over a long case. Every extra month of delay is paid for out of your settlement, not the insurer's."
    );
  }

  const steps = [
    `Cash advance received: ${money(i.advance)}${i.upfrontFee > 0 ? ` plus ${money(i.upfrontFee)} in upfront fees financed into the balance` : ""}.`,
    i.compounding
      ? `Compounding at ${i.monthlyRate}% per month for ${i.months} months: repayment = ${money(financed)} × (1 + ${(r).toFixed(4)})^${i.months} = ${money(repayment)}.`
      : `Simple interest at ${i.monthlyRate}% per month for ${i.months} months: repayment = ${money(financed)} + (${money(i.advance)} × ${i.monthlyRate}% × ${i.months}) = ${money(repayment)}.`,
    `Funding cost (everything above the cash you received): ${money(repayment)} − ${money(i.advance)} = ${money(fundingCost)}.`,
    `Attorney fee at ${i.attorneyFeePercent}% of ${money(i.grossSettlement)}: ${money(attorneyFee)}. Case costs ${money(i.caseCosts)}, medical liens/other deductions ${money(i.liens)}.`,
    `Net proceeds before repaying the advance: ${money(i.grossSettlement)} − ${money(attorneyFee)} − ${money(i.caseCosts)} − ${money(i.liens)} = ${money(netBeforeRepayment)}.`,
    `Net to you after repayment: ${money(netBeforeRepayment)} − ${money(repayment)} = ${money(netToClient)}.`,
    breakEvenGross !== null
      ? `Break-even: your gross settlement must reach about ${money(breakEvenGross)} before you keep anything after the fee, costs, liens, and this repayment.`
      : "Break-even cannot be computed with an attorney fee of 100% or more.",
  ];

  return {
    inputs: i,
    repayment,
    fundingCost,
    interestAndFees: fundingCost,
    attorneyFee,
    netBeforeRepayment,
    netToClient,
    percentConsumed,
    breakEvenGross,
    advanceShareOfGross,
    warnings,
    steps,
  };
}

const DEFAULTS: LoanInputs = {
  advance: 5000,
  monthlyRate: 2,
  upfrontFee: 250,
  months: 12,
  compounding: true,
  grossSettlement: 60000,
  attorneyFeePercent: 33.33,
  caseCosts: 1500,
  liens: 8000,
};

export function SettlementLoanCalculator() {
  const [advance, setAdvance] = useState(String(DEFAULTS.advance));
  const [monthlyRate, setMonthlyRate] = useState(String(DEFAULTS.monthlyRate));
  const [upfrontFee, setUpfrontFee] = useState(String(DEFAULTS.upfrontFee));
  const [months, setMonths] = useState(String(DEFAULTS.months));
  const [compounding, setCompounding] = useState(DEFAULTS.compounding);
  const [gross, setGross] = useState(String(DEFAULTS.grossSettlement));
  const [attorneyFee, setAttorneyFee] = useState(
    String(DEFAULTS.attorneyFeePercent)
  );
  const [caseCosts, setCaseCosts] = useState(String(DEFAULTS.caseCosts));
  const [liens, setLiens] = useState(String(DEFAULTS.liens));
  const [result, setResult] = useState<LoanResult>(() => calculate(DEFAULTS));

  function run(e: React.FormEvent) {
    e.preventDefault();
    setResult(
      calculate({
        advance: num(advance),
        monthlyRate: num(monthlyRate),
        upfrontFee: num(upfrontFee),
        months: num(months),
        compounding,
        grossSettlement: num(gross),
        attorneyFeePercent: Math.min(num(attorneyFee), 100),
        caseCosts: num(caseCosts),
        liens: num(liens),
      })
    );
  }

  return (
    <>
      <form className="form-card" onSubmit={run}>
        <label htmlFor="sl-advance">Cash advance amount ($)</label>
        <input
          id="sl-advance"
          inputMode="decimal"
          placeholder="e.g. 5,000"
          value={advance}
          onChange={(e) => setAdvance(e.target.value)}
        />
        <label htmlFor="sl-rate">Monthly rate / fee (%)</label>
        <input
          id="sl-rate"
          inputMode="decimal"
          placeholder="e.g. 2 — check your contract"
          value={monthlyRate}
          onChange={(e) => setMonthlyRate(e.target.value)}
        />
        <p className="calc-field-help">
          Settlement funding is often priced per month, not per year. A
          &ldquo;small&rdquo; 2–3% monthly rate is 24–36%+ per year before
          compounding.
        </p>
        <label htmlFor="sl-fee">Upfront / origination fee ($)</label>
        <input
          id="sl-fee"
          inputMode="decimal"
          value={upfrontFee}
          onChange={(e) => setUpfrontFee(e.target.value)}
        />
        <label htmlFor="sl-months">Months until settlement</label>
        <input
          id="sl-months"
          inputMode="decimal"
          placeholder="e.g. 12"
          value={months}
          onChange={(e) => setMonths(e.target.value)}
        />
        <label htmlFor="sl-compounding">How does the balance grow?</label>
        <select
          id="sl-compounding"
          value={compounding ? "compound" : "simple"}
          onChange={(e) => setCompounding(e.target.value === "compound")}
        >
          <option value="compound">Compounding monthly</option>
          <option value="simple">Simple (non-compounding)</option>
        </select>
        <p className="calc-field-help">
          If the contract does not say clearly, assume compounding — it is the
          more expensive reading, and the one that protects you.
        </p>
        <label htmlFor="sl-gross">Expected gross settlement ($)</label>
        <input
          id="sl-gross"
          inputMode="decimal"
          placeholder="e.g. 60,000"
          value={gross}
          onChange={(e) => setGross(e.target.value)}
        />
        <label htmlFor="sl-attorney">Attorney fee (%)</label>
        <input
          id="sl-attorney"
          inputMode="decimal"
          value={attorneyFee}
          onChange={(e) => setAttorneyFee(e.target.value)}
        />
        <label htmlFor="sl-costs">Case costs ($)</label>
        <input
          id="sl-costs"
          inputMode="decimal"
          value={caseCosts}
          onChange={(e) => setCaseCosts(e.target.value)}
        />
        <label htmlFor="sl-liens">Medical liens / other deductions ($)</label>
        <input
          id="sl-liens"
          inputMode="decimal"
          value={liens}
          onChange={(e) => setLiens(e.target.value)}
        />
        <button type="submit" className="btn btn-burgundy">
          Calculate the Real Cost
        </button>
      </form>

      {result && (
        <div className="calc-result" aria-live="polite">
          <p className="calc-range-label">Total repayment at settlement</p>
          <p className="calc-range">{money(result.repayment)}</p>
          <p className="calc-sub">
            Net to you after the attorney fee, costs, liens, and repayment:{" "}
            <strong>{money(result.netToClient)}</strong>. The advance
            repayment consumes {result.percentConsumed.toFixed(1)}% of the
            gross settlement.
          </p>
          {result.warnings.map((w, i) => (
            <p key={i} className="disclaimer" style={{ margin: "0 0 12px" }}>
              <strong>Warning:</strong> {w}
            </p>
          ))}
          <table>
            <tbody>
              <tr>
                <td>Cash advance received</td>
                <td>{money(result.inputs.advance)}</td>
              </tr>
              <tr>
                <td>Funding cost (fees + interest)</td>
                <td>{money(result.fundingCost)}</td>
              </tr>
              <tr>
                <td>Total repayment</td>
                <td>{money(result.repayment)}</td>
              </tr>
              <tr>
                <td>Gross settlement</td>
                <td>{money(result.inputs.grossSettlement)}</td>
              </tr>
              <tr>
                <td>Attorney fee</td>
                <td>−{money(result.attorneyFee)}</td>
              </tr>
              <tr>
                <td>Case costs</td>
                <td>−{money(result.inputs.caseCosts)}</td>
              </tr>
              <tr>
                <td>Medical liens / deductions</td>
                <td>−{money(result.inputs.liens)}</td>
              </tr>
              <tr>
                <td>Advance repayment</td>
                <td>−{money(result.repayment)}</td>
              </tr>
              <tr className="total">
                <td>Net to you</td>
                <td>{money(result.netToClient)}</td>
              </tr>
              <tr>
                <td>Repayment as % of gross settlement</td>
                <td>{result.percentConsumed.toFixed(1)}%</td>
              </tr>
              <tr>
                <td>Break-even gross settlement</td>
                <td>
                  {result.breakEvenGross !== null
                    ? money(result.breakEvenGross)
                    : "—"}
                </td>
              </tr>
            </tbody>
          </table>
          <h3
            style={{
              fontFamily: "var(--serif)",
              color: "var(--navy-dark)",
              margin: "20px 0 6px",
              fontSize: 19,
            }}
          >
            How this estimate was calculated
          </h3>
          <ol className="calc-steps">
            {result.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="tool-disclaimer">
            Estimate only — not legal or financial advice. Settlement loan and
            pre-settlement funding terms vary by state, company, and contract;
            read the repayment schedule in your agreement and ask your
            attorney to review it before signing. {TOOL_DISCLAIMER}
          </p>
        </div>
      )}
    </>
  );
}
