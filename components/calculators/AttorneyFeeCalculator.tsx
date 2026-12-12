"use client";

import { useState } from "react";
import { money } from "@/lib/settlement";
import { TOOL_DISCLAIMER } from "@/lib/tools";

function num(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

interface FeeInputs {
  gross: number;
  feePercent: number;
  feeOnNetOfCosts: boolean;
  caseCosts: number;
  medicalLiens: number;
  subrogation: number;
  loanRepayment: number;
  otherDeductions: number;
}

interface FeeResult {
  inputs: FeeInputs;
  feeBase: number;
  attorneyFee: number;
  feeOnGross: number;
  feeOnNet: number;
  methodDifference: number;
  totalDeductions: number;
  netToClient: number;
  clientPercent: number;
  warnings: string[];
  steps: string[];
}

function calculate(i: FeeInputs): FeeResult {
  const pct = i.feePercent / 100;
  const feeOnGross = i.gross * pct;
  const feeOnNet = Math.max(i.gross - i.caseCosts, 0) * pct;
  const feeBase = i.feeOnNetOfCosts
    ? Math.max(i.gross - i.caseCosts, 0)
    : i.gross;
  const attorneyFee = feeBase * pct;
  const otherTotal =
    i.caseCosts +
    i.medicalLiens +
    i.subrogation +
    i.loanRepayment +
    i.otherDeductions;
  const totalDeductions = attorneyFee + otherTotal;
  const netToClient = i.gross - totalDeductions;
  const clientPercent = i.gross > 0 ? (netToClient / i.gross) * 100 : 0;
  const methodDifference = feeOnGross - feeOnNet;

  const warnings: string[] = [];
  if (i.gross > 0 && totalDeductions > i.gross) {
    warnings.push(
      "Total deductions exceed the gross settlement on these numbers. In a real disbursement, liens and costs are usually negotiated down or the settlement is too small to accept — do not sign a release until your attorney shows you a written settlement statement with a positive net."
    );
  } else if (i.gross > 0 && clientPercent < 40) {
    warnings.push(
      `You would keep only ${clientPercent.toFixed(1)}% of the gross settlement. That can happen with large liens, but it is exactly when lien negotiation and the gross-vs-net fee clause matter most — ask what can be reduced before disbursement.`
    );
  }
  if (!i.feeOnNetOfCosts && methodDifference >= 500) {
    warnings.push(
      `Your fee is calculated on the gross amount. If the same percentage were applied after case costs, the fee would be ${money(methodDifference)} lower. Check whether your retainer agreement allows negotiating this clause.`
    );
  }
  if (i.feePercent > 40) {
    warnings.push(
      "A contingency fee above 40% is higher than the common 33.3% pre-suit / 40% after-filing range in many personal injury cases, and some states cap fees in certain case types. Confirm the percentage and any state cap in your signed agreement."
    );
  }

  const steps = [
    `Gross settlement/award: ${money(i.gross)}.`,
    i.feeOnNetOfCosts
      ? `Fee base (net of case costs): ${money(i.gross)} − ${money(i.caseCosts)} = ${money(feeBase)}. Attorney fee at ${i.feePercent}%: ${money(attorneyFee)}.`
      : `Fee base (gross): ${money(i.gross)}. Attorney fee at ${i.feePercent}%: ${money(attorneyFee)}.`,
    `Method comparison: fee on gross would be ${money(feeOnGross)}; fee after case costs would be ${money(feeOnNet)} — a difference of ${money(methodDifference)}.`,
    `Other deductions: case costs ${money(i.caseCosts)} + medical liens ${money(i.medicalLiens)} + insurance/subrogation ${money(i.subrogation)} + settlement loan repayment ${money(i.loanRepayment)} + other ${money(i.otherDeductions)} = ${money(otherTotal)}.`,
    `Total deductions: ${money(attorneyFee)} + ${money(otherTotal)} = ${money(totalDeductions)}.`,
    `Net to you: ${money(i.gross)} − ${money(totalDeductions)} = ${money(netToClient)} (${clientPercent.toFixed(1)}% of the gross settlement).`,
  ];

  return {
    inputs: i,
    feeBase,
    attorneyFee,
    feeOnGross,
    feeOnNet,
    methodDifference,
    totalDeductions,
    netToClient,
    clientPercent,
    warnings,
    steps,
  };
}

const DEFAULTS: FeeInputs = {
  gross: 100000,
  feePercent: 33.33,
  feeOnNetOfCosts: false,
  caseCosts: 2500,
  medicalLiens: 12000,
  subrogation: 0,
  loanRepayment: 0,
  otherDeductions: 0,
};

export function AttorneyFeeCalculator() {
  const [gross, setGross] = useState(String(DEFAULTS.gross));
  const [feePercent, setFeePercent] = useState(String(DEFAULTS.feePercent));
  const [feeMethod, setFeeMethod] = useState<"gross" | "net">("gross");
  const [caseCosts, setCaseCosts] = useState(String(DEFAULTS.caseCosts));
  const [medicalLiens, setMedicalLiens] = useState(
    String(DEFAULTS.medicalLiens)
  );
  const [subrogation, setSubrogation] = useState("0");
  const [loanRepayment, setLoanRepayment] = useState("0");
  const [otherDeductions, setOtherDeductions] = useState("0");
  const [result, setResult] = useState<FeeResult>(() => calculate(DEFAULTS));

  function run(e: React.FormEvent) {
    e.preventDefault();
    setResult(
      calculate({
        gross: num(gross),
        feePercent: Math.min(num(feePercent), 100),
        feeOnNetOfCosts: feeMethod === "net",
        caseCosts: num(caseCosts),
        medicalLiens: num(medicalLiens),
        subrogation: num(subrogation),
        loanRepayment: num(loanRepayment),
        otherDeductions: num(otherDeductions),
      })
    );
  }

  return (
    <>
      <form className="form-card" onSubmit={run}>
        <label htmlFor="af-gross">Gross settlement / award ($)</label>
        <input
          id="af-gross"
          inputMode="decimal"
          placeholder="e.g. 100,000"
          value={gross}
          onChange={(e) => setGross(e.target.value)}
        />
        <label htmlFor="af-fee">Contingency fee (%)</label>
        <input
          id="af-fee"
          inputMode="decimal"
          value={feePercent}
          onChange={(e) => setFeePercent(e.target.value)}
        />
        <p className="calc-field-help">
          Common presets: <strong>33.33%</strong> if the case settles before
          a lawsuit is filed, <strong>40%</strong> after filing. Your signed
          retainer agreement controls — enter its exact percentage.
        </p>
        <label htmlFor="af-method">Fee calculated on</label>
        <select
          id="af-method"
          value={feeMethod}
          onChange={(e) => setFeeMethod(e.target.value as "gross" | "net")}
        >
          <option value="gross">Gross settlement (before case costs)</option>
          <option value="net">Net of case costs (costs deducted first)</option>
        </select>
        <p className="calc-field-help">
          This one clause can change your check by hundreds or thousands of
          dollars. The result below compares both methods either way.
        </p>
        <label htmlFor="af-costs">Case costs / expenses ($)</label>
        <input
          id="af-costs"
          inputMode="decimal"
          value={caseCosts}
          onChange={(e) => setCaseCosts(e.target.value)}
        />
        <label htmlFor="af-liens">Medical liens ($)</label>
        <input
          id="af-liens"
          inputMode="decimal"
          value={medicalLiens}
          onChange={(e) => setMedicalLiens(e.target.value)}
        />
        <label htmlFor="af-subro">Health insurance / subrogation ($)</label>
        <input
          id="af-subro"
          inputMode="decimal"
          value={subrogation}
          onChange={(e) => setSubrogation(e.target.value)}
        />
        <label htmlFor="af-loan">Settlement loan repayment ($, optional)</label>
        <input
          id="af-loan"
          inputMode="decimal"
          value={loanRepayment}
          onChange={(e) => setLoanRepayment(e.target.value)}
        />
        <label htmlFor="af-other">Other deductions ($)</label>
        <input
          id="af-other"
          inputMode="decimal"
          value={otherDeductions}
          onChange={(e) => setOtherDeductions(e.target.value)}
        />
        <button type="submit" className="btn btn-burgundy">
          Calculate My Net Settlement
        </button>
      </form>

      {result && (
        <div className="calc-result" aria-live="polite">
          <p className="calc-range-label">Net settlement to you</p>
          <p className="calc-range">{money(result.netToClient)}</p>
          <p className="calc-sub">
            Attorney fee: <strong>{money(result.attorneyFee)}</strong>. Total
            deductions: <strong>{money(result.totalDeductions)}</strong>. You
            keep {result.clientPercent.toFixed(1)}% of the gross settlement.
          </p>
          {result.warnings.map((w, i) => (
            <p key={i} className="disclaimer" style={{ margin: "0 0 12px" }}>
              <strong>Warning:</strong> {w}
            </p>
          ))}
          <table>
            <tbody>
              <tr>
                <td>Gross settlement / award</td>
                <td>{money(result.inputs.gross)}</td>
              </tr>
              <tr>
                <td>
                  Attorney fee ({result.inputs.feePercent}% of{" "}
                  {result.inputs.feeOnNetOfCosts
                    ? "net of case costs"
                    : "gross"}
                  )
                </td>
                <td>−{money(result.attorneyFee)}</td>
              </tr>
              <tr>
                <td>Case costs / expenses</td>
                <td>−{money(result.inputs.caseCosts)}</td>
              </tr>
              <tr>
                <td>Medical liens</td>
                <td>−{money(result.inputs.medicalLiens)}</td>
              </tr>
              <tr>
                <td>Health insurance / subrogation</td>
                <td>−{money(result.inputs.subrogation)}</td>
              </tr>
              <tr>
                <td>Settlement loan repayment</td>
                <td>−{money(result.inputs.loanRepayment)}</td>
              </tr>
              <tr>
                <td>Other deductions</td>
                <td>−{money(result.inputs.otherDeductions)}</td>
              </tr>
              <tr>
                <td>Total deductions</td>
                <td>−{money(result.totalDeductions)}</td>
              </tr>
              <tr className="total">
                <td>Net to you</td>
                <td>{money(result.netToClient)}</td>
              </tr>
              <tr>
                <td>Your share of gross settlement</td>
                <td>{result.clientPercent.toFixed(1)}%</td>
              </tr>
              <tr>
                <td>Fee if calculated on gross</td>
                <td>{money(result.feeOnGross)}</td>
              </tr>
              <tr>
                <td>Fee if calculated after case costs</td>
                <td>{money(result.feeOnNet)}</td>
              </tr>
              <tr>
                <td>Gross-vs-net method difference</td>
                <td>{money(result.methodDifference)}</td>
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
            Estimate only — not legal advice. Your signed fee agreement, state
            fee caps where they apply, negotiated lien reductions, and the
            final settlement statement control the real numbers. Ask your
            attorney for a written disbursement breakdown before signing a
            release. {TOOL_DISCLAIMER}
          </p>
        </div>
      )}
    </>
  );
}
