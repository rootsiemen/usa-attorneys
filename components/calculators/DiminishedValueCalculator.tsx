"use client";

import { useState } from "react";
import { money } from "@/lib/settlement";
import { TOOL_DISCLAIMER } from "@/lib/tools";

function num(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware",
  "District of Columbia","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota",
  "Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey",
  "New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon",
  "Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah",
  "Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming",
];

const DAMAGE_OPTIONS = [
  { value: "1", label: "Severe structural damage (modifier 1.00)" },
  { value: "0.75", label: "Major structure / panels (modifier 0.75)" },
  { value: "0.5", label: "Moderate damage (modifier 0.50)" },
  { value: "0.25", label: "Minor damage (modifier 0.25)" },
  { value: "0", label: "No structural damage (modifier 0.00)" },
];

function mileageModifier(miles: number): number {
  if (miles < 20000) return 1;
  if (miles < 40000) return 0.8;
  if (miles < 60000) return 0.6;
  if (miles < 80000) return 0.4;
  if (miles < 100000) return 0.2;
  return 0;
}

interface Inputs {
  preValue: number;
  mileage: number;
  damageModifier: number;
  repairCost: number;
  quote1: number;
  quote2: number;
  state: string;
  payer: string;
  vehicleYear: number;
}

interface Result {
  inputs: Inputs;
  cap: number;
  mileMod: number;
  formula17c: number;
  marketLoss: number | null;
  avgQuote: number | null;
  recommendedLow: number;
  recommendedHigh: number;
  percentOfPre: number;
  verdict: string;
  notes: string[];
  steps: string[];
}

function calculate(i: Inputs): Result {
  const cap = i.preValue * 0.1;
  const mileMod = mileageModifier(i.mileage);
  const formula17c = cap * i.damageModifier * mileMod;
  const quotes = [i.quote1, i.quote2].filter((q) => q > 0);
  const avgQuote = quotes.length
    ? quotes.reduce((a, b) => a + b, 0) / quotes.length
    : null;
  const marketLoss =
    avgQuote !== null ? Math.max(i.preValue - avgQuote, 0) : null;

  const anchor = marketLoss !== null && marketLoss > 0 ? marketLoss : formula17c;
  const recommendedLow = Math.round(anchor * 0.85);
  const recommendedHigh = Math.round(anchor * 1.1);
  const percentOfPre = i.preValue > 0 ? (anchor / i.preValue) * 100 : 0;

  let verdict: string;
  if (anchor >= 2000) verdict = "Worth a full claim — document it properly and demand it in writing.";
  else if (anchor >= 500) verdict = "Worth asking for — a short written demand with evidence can pay for itself.";
  else verdict = "Small-claim territory — still ask, but weigh the time against the amount.";

  const notes: string[] = [];
  if (marketLoss !== null && formula17c > 0 && marketLoss > formula17c * 1.5) {
    notes.push(
      "Your market evidence is much higher than the 17c formula. That gap is normal: 17c is an insurer-friendly starting point with a hard 10% cap, not a measure of what a buyer will actually pay for a car with an accident history. Lead with the dealer/appraiser quotes, not the formula."
    );
  }
  if (i.mileage >= 100000) {
    notes.push(
      "At 100,000+ miles the 17c mileage modifier drops to zero, so the formula says your loss is $0 — even if the car plainly lost value. Market quotes matter even more on higher-mileage cars."
    );
  }
  if (i.payer === "own") {
    notes.push(
      "First-party diminished value (claiming against your own insurer) is restricted or excluded in many states and policies. Third-party claims against the at-fault driver's insurer are usually the stronger route. Check your policy language and state law before relying on this number."
    );
  }
  if (i.state === "Georgia") {
    notes.push(
      "Georgia is where the 17c formula came from (a 2002 State Farm class-action order), and Georgia law is comparatively favorable to diminished value claims — including, in some situations, first-party claims. Insurers there still start from 17c, so market evidence is how you move above it."
    );
  }
  if (i.repairCost > 0 && i.preValue > 0 && i.repairCost / i.preValue > 0.5) {
    notes.push(
      "Your repair cost is over half the car's pre-accident value. Ask whether the car should have been treated as a total loss, and get the insurer's valuation in writing — diminished value and total-loss valuation disputes often travel together."
    );
  }

  const steps = [
    `Pre-accident value: ${money(i.preValue)}. The 17c base-loss cap is 10% of that: ${money(cap)}.`,
    `Damage modifier ${i.damageModifier.toFixed(2)} × mileage modifier ${mileMod.toFixed(2)} (${i.mileage.toLocaleString()} miles).`,
    `17c formula result: ${money(cap)} × ${i.damageModifier.toFixed(2)} × ${mileMod.toFixed(2)} = ${money(formula17c)}.`,
    avgQuote !== null && marketLoss !== null
      ? `Market-based loss: ${money(i.preValue)} − ${money(avgQuote)} (average post-repair quote) = ${money(marketLoss)}.`
      : "No post-repair quotes entered, so no market-based loss yet. One or two written dealer/appraiser quotes usually beat the formula.",
    `Recommended claim range: ${money(recommendedLow)} – ${money(recommendedHigh)} (${percentOfPre.toFixed(1)}% of pre-accident value), anchored on ${marketLoss !== null && marketLoss > 0 ? "your market evidence" : "the 17c result"}.`,
  ];

  return {
    inputs: i,
    cap,
    mileMod,
    formula17c,
    marketLoss,
    avgQuote,
    recommendedLow,
    recommendedHigh,
    percentOfPre,
    verdict,
    notes,
    steps,
  };
}

const DEFAULTS: Inputs = {
  preValue: 32000,
  mileage: 42000,
  damageModifier: 0.5,
  repairCost: 8500,
  quote1: 27500,
  quote2: 0,
  state: "Georgia",
  payer: "at-fault",
  vehicleYear: 2022,
};

export function DiminishedValueCalculator() {
  const [preValue, setPreValue] = useState(String(DEFAULTS.preValue));
  const [mileage, setMileage] = useState(String(DEFAULTS.mileage));
  const [damage, setDamage] = useState(String(DEFAULTS.damageModifier));
  const [repairCost, setRepairCost] = useState(String(DEFAULTS.repairCost));
  const [quote1, setQuote1] = useState(String(DEFAULTS.quote1));
  const [quote2, setQuote2] = useState("");
  const [state, setState] = useState(DEFAULTS.state);
  const [payer, setPayer] = useState(DEFAULTS.payer);
  const [vehicleYear, setVehicleYear] = useState(String(DEFAULTS.vehicleYear));
  const [result, setResult] = useState<Result>(() => calculate(DEFAULTS));

  function run(e: React.FormEvent) {
    e.preventDefault();
    setResult(
      calculate({
        preValue: num(preValue),
        mileage: num(mileage),
        damageModifier: num(damage),
        repairCost: num(repairCost),
        quote1: num(quote1),
        quote2: num(quote2),
        state,
        payer,
        vehicleYear: num(vehicleYear),
      })
    );
  }

  return (
    <>
      <form className="form-card" onSubmit={run}>
        <label htmlFor="dv-pre">Pre-accident vehicle value ($)</label>
        <input id="dv-pre" inputMode="decimal" placeholder="e.g. 32,000" value={preValue} onChange={(e) => setPreValue(e.target.value)} />
        <p className="calc-field-help">What the car was worth the day before the accident — KBB, Edmunds, or NADA for your exact trim and mileage.</p>
        <label htmlFor="dv-year">Vehicle year (optional)</label>
        <input id="dv-year" inputMode="numeric" placeholder="e.g. 2022" value={vehicleYear} onChange={(e) => setVehicleYear(e.target.value)} />
        <label htmlFor="dv-miles">Mileage at accident</label>
        <input id="dv-miles" inputMode="decimal" placeholder="e.g. 42,000" value={mileage} onChange={(e) => setMileage(e.target.value)} />
        <label htmlFor="dv-damage">Damage severity</label>
        <select id="dv-damage" value={damage} onChange={(e) => setDamage(e.target.value)}>
          {DAMAGE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <label htmlFor="dv-repair">Repair cost ($)</label>
        <input id="dv-repair" inputMode="decimal" placeholder="From the final repair invoice" value={repairCost} onChange={(e) => setRepairCost(e.target.value)} />
        <label htmlFor="dv-quote1">Post-repair value quote 1 ($) — optional</label>
        <input id="dv-quote1" inputMode="decimal" placeholder="Dealer/appraiser offer after repair" value={quote1} onChange={(e) => setQuote1(e.target.value)} />
        <label htmlFor="dv-quote2">Post-repair value quote 2 ($) — optional</label>
        <input id="dv-quote2" inputMode="decimal" placeholder="A second quote strengthens the claim" value={quote2} onChange={(e) => setQuote2(e.target.value)} />
        <p className="calc-field-help">Written post-repair quotes are the strongest evidence. The 17c formula alone usually understates the real loss.</p>
        <label htmlFor="dv-state">State</label>
        <select id="dv-state" value={state} onChange={(e) => setState(e.target.value)}>
          {STATES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <label htmlFor="dv-payer">Who would pay the claim?</label>
        <select id="dv-payer" value={payer} onChange={(e) => setPayer(e.target.value)}>
          <option value="at-fault">At-fault driver&apos;s insurer (third-party)</option>
          <option value="own">My own insurer (first-party)</option>
          <option value="um">Uninsured / underinsured motorist coverage</option>
        </select>
        <button type="submit" className="btn btn-burgundy">
          Estimate My Value Loss
        </button>
      </form>

      {result && (
        <div className="calc-result" aria-live="polite">
          <p className="calc-range-label">Recommended diminished value claim range</p>
          <p className="calc-range">
            {money(result.recommendedLow)} – {money(result.recommendedHigh)}
          </p>
          <p className="calc-sub">
            <strong>{result.verdict}</strong> That is {result.percentOfPre.toFixed(1)}% of the car&apos;s pre-accident value in {result.inputs.state}.
          </p>
          {result.notes.map((n, i) => (
            <p key={i} className="disclaimer" style={{ margin: "0 0 12px" }}>
              <strong>Note:</strong> {n}
            </p>
          ))}
          <table>
            <tbody>
              <tr><td>Pre-accident value</td><td>{money(result.inputs.preValue)}</td></tr>
              <tr><td>17c base-loss cap (10%)</td><td>{money(result.cap)}</td></tr>
              <tr><td>Damage modifier</td><td>{result.inputs.damageModifier.toFixed(2)}</td></tr>
              <tr><td>Mileage modifier</td><td>{result.mileMod.toFixed(2)}</td></tr>
              <tr><td>17c formula result</td><td>{money(result.formula17c)}</td></tr>
              <tr>
                <td>Market-based loss (quotes)</td>
                <td>{result.marketLoss !== null ? money(result.marketLoss) : "Add a post-repair quote"}</td>
              </tr>
              <tr><td>Repair cost</td><td>{money(result.inputs.repairCost)}</td></tr>
              <tr className="total">
                <td>Recommended claim range</td>
                <td>{money(result.recommendedLow)} – {money(result.recommendedHigh)}</td>
              </tr>
            </tbody>
          </table>
          <h3 style={{ fontFamily: "var(--serif)", color: "var(--navy-dark)", margin: "20px 0 6px", fontSize: 19 }}>
            How this estimate was calculated
          </h3>
          <ol className="calc-steps">
            {result.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="tool-disclaimer">
            Estimate only — not legal or insurance advice. Diminished value
            rules, deadlines, and first-party restrictions vary by state and
            policy. {TOOL_DISCLAIMER}
          </p>
        </div>
      )}
    </>
  );
}
