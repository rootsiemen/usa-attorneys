"use client";

import { useState } from "react";
import { LIEN_STATES } from "@/lib/lien-data";

type Row = (typeof LIEN_STATES)[number];
type Deadline = {
  label: string;
  date: Date | null;
  rule: string;
  note?: string;
};

function parseDate(v: string): Date | null {
  if (!v) return null;
  const d = new Date(`${v}T12:00:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}
function fmt(d: Date | null): string {
  return d
    ? d.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "See rule — formula deadline";
}
function addUnit(base: Date, amount: number, unit: string): Date {
  const d = new Date(base);
  if (unit === "days") d.setDate(d.getDate() + amount);
  else if (unit === "business_days") {
    let left = amount;
    while (left > 0) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) left--;
    }
  } else if (unit === "months") d.setMonth(d.getMonth() + amount);
  else if (unit === "years") d.setFullYear(d.getFullYear() + amount);
  return d;
}
function fifteenthAfter(base: Date, months: number): Date {
  return new Date(base.getFullYear(), base.getMonth() + months, 15, 12);
}
function anchorFor(
  countedFrom: string,
  dates: { first: Date | null; last: Date | null; completion: Date | null; recording: Date | null }
): Date | null {
  const c = countedFrom.toLowerCase();
  if (c.includes("first furnishing") || c.includes("first work")) return dates.first;
  if (c.includes("recording") || c.includes("recorded") || c.includes("filing"))
    return dates.recording;
  if (c.includes("completion") || c.includes("complete")) return dates.completion || dates.last;
  return dates.last || dates.completion;
}

export function MechanicsLienCalculator() {
  const [state, setState] = useState("California");
  const [role, setRole] = useState("subcontractor");
  const [project, setProject] = useState("private-commercial");
  const [first, setFirst] = useState("2026-11-02");
  const [last, setLast] = useState("2026-12-01");
  const [completion, setCompletion] = useState("");
  const [noticeCompletion, setNoticeCompletion] = useState("");
  const [recording, setRecording] = useState("");
  const [result, setResult] = useState<Deadline[] | null>(null);
  const [row, setRow] = useState<Row | null>(null);

  function run(e: React.FormEvent) {
    e.preventDefault();
    const r = LIEN_STATES.find((s) => s.state === state) || LIEN_STATES[0];
    setRow(r);
    const dates = {
      first: parseDate(first),
      last: parseDate(last),
      completion: parseDate(completion),
      recording: parseDate(recording),
    };
    const out: Deadline[] = [];

    if (project === "federal") {
      out.push({
        label: "Miller Act notice to prime contractor (2nd-tier claimants)",
        date: dates.last ? addUnit(dates.last, 90, "days") : null,
        rule: "Written notice within 90 days after last furnishing (40 U.S.C. § 3133). First-tier subs/suppliers contracting directly with the prime generally do not owe this notice.",
      });
      out.push({
        label: "Miller Act payment-bond suit deadline",
        date: dates.last ? addUnit(dates.last, 1, "years") : null,
        rule: "Suit on the payment bond within 1 year after last furnishing. Federal property cannot be liened — the bond claim replaces the lien.",
      });
      setResult(out);
      return;
    }
    if (project === "public") {
      out.push({
        label: "Public project — bond claim, not a lien",
        date: null,
        rule: "Public property generally cannot be liened. Payment-bond (Little Miller Act) notice and suit deadlines apply instead and vary by state — confirm the bond statute for this state before relying on any date.",
        note: `State lien statute for reference: ${r.statute_citation}`,
      });
      setResult(out);
      return;
    }

    const residential = project === "private-residential";
    const items: [string, Row["preliminary_notice"] | Row["lien_recording"] | Row["enforcement"]][] = [
      ["Preliminary notice", r.preliminary_notice],
      ["Lien recording / filing", r.lien_recording],
      ["Enforcement (foreclosure suit)", r.enforcement],
    ];
    let recordingDeadline: Date | null = dates.recording;
    for (const [label, item] of items) {
      let date: Date | null = null;
      let note: string | undefined;
      if (r.code === "TX" && dates.last && label !== "Enforcement (foreclosure suit)") {
        if (label === "Preliminary notice" && role !== "prime") {
          date = fifteenthAfter(dates.last, residential ? 2 : 3);
          note = "Texas monthly formula applied to your last-furnishing month; each unpaid month has its own notice date.";
        } else if (label === "Lien recording / filing") {
          date = fifteenthAfter(dates.last, residential ? 3 : 4);
          recordingDeadline = date;
        }
      } else if (item.amount !== null && item.unit) {
        const anchor =
          label === "Enforcement (foreclosure suit)" &&
          item.counted_from.toLowerCase().includes("last day")
            ? recordingDeadline
            : anchorFor(item.counted_from, { ...dates, recording: recordingDeadline });
        if (anchor) date = addUnit(anchor, item.amount, item.unit);
        if (label === "Lien recording / filing" && date && !recordingDeadline)
          recordingDeadline = date;
      }
      const nc = parseDate(noticeCompletion);
      if (label === "Lien recording / filing" && nc && date) {
        note =
          "A recorded notice of completion/cessation shortens recording in several states (e.g. CA 60/30 days, AZ 60, NV 40). Check the rule text against your notice date — the earlier date controls.";
      }
      out.push({
        label,
        date,
        rule: item.rule_text,
        note:
          note ||
          ("role_or_project_variations" in item && item.role_or_project_variations
            ? String(item.role_or_project_variations)
            : undefined),
      });
    }
    setResult(out);
  }

  const today = new Date();
  return (
    <>
      <form className="form-card" onSubmit={run}>
        <label htmlFor="ml-state">Project state</label>
        <select id="ml-state" value={state} onChange={(e) => setState(e.target.value)}>
          {LIEN_STATES.map((s) => (
            <option key={s.code} value={s.state}>{s.state}</option>
          ))}
        </select>
        <label htmlFor="ml-role">Your role</label>
        <select id="ml-role" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="prime">General / prime contractor</option>
          <option value="subcontractor">Subcontractor</option>
          <option value="supplier">Material supplier</option>
          <option value="laborer">Laborer</option>
        </select>
        <label htmlFor="ml-project">Project type</label>
        <select id="ml-project" value={project} onChange={(e) => setProject(e.target.value)}>
          <option value="private-commercial">Private — commercial</option>
          <option value="private-residential">Private — residential</option>
          <option value="public">Public (state/city) project</option>
          <option value="federal">Federal project (Miller Act)</option>
        </select>
        <label htmlFor="ml-first">First day you furnished labor/materials</label>
        <input id="ml-first" type="date" value={first} onChange={(e) => setFirst(e.target.value)} />
        <label htmlFor="ml-last">Last day you furnished labor/materials</label>
        <input id="ml-last" type="date" value={last} onChange={(e) => setLast(e.target.value)} />
        <label htmlFor="ml-completion">Project completion date (optional)</label>
        <input id="ml-completion" type="date" value={completion} onChange={(e) => setCompletion(e.target.value)} />
        <label htmlFor="ml-noc">Notice of completion recorded (optional)</label>
        <input id="ml-noc" type="date" value={noticeCompletion} onChange={(e) => setNoticeCompletion(e.target.value)} />
        <label htmlFor="ml-recording">Lien already recorded on (optional)</label>
        <input id="ml-recording" type="date" value={recording} onChange={(e) => setRecording(e.target.value)} />
        <button type="submit" className="btn btn-burgundy">Check My Lien Deadlines</button>
      </form>

      {result && row && (
        <div className="calc-result" aria-live="polite">
          <p className="calc-range-label">{row.state} mechanics lien deadlines</p>
          <table>
            <tbody>
              {result.map((d) => {
                const days = d.date
                  ? Math.ceil((d.date.getTime() - today.getTime()) / 86400000)
                  : null;
                return (
                  <tr key={d.label}>
                    <td>
                      <strong>{d.label}</strong>
                      <br />{d.rule}
                      {d.note && <><br /><em>{d.note}</em></>}
                    </td>
                    <td>
                      <strong>{fmt(d.date)}</strong>
                      {days !== null && (
                        <><br />{days < 0 ? `${Math.abs(days)} days ago — likely missed` : days <= 14 ? `${days} days left — urgent` : `${days} days left`}</>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="disclaimer" style={{ margin: "12px 0" }}>
            <strong>Statute:</strong> {row.statute_citation}.{" "}
            <a href={row.source_url} target="_blank" rel="noopener noreferrer">Source table</a>
            {row.verified ? "" : " — this state's rules had conflicting sources in our check; verify in the statute text before relying on a date."}
          </p>
          {row.caveats.length > 0 && (
            <p className="disclaimer" style={{ margin: "12px 0" }}>
              <strong>Watch out:</strong> {row.caveats.join(" ")}
            </p>
          )}
          <p className="tool-disclaimer">
            Estimate only — not legal advice. Lien deadlines are strict and
            fact-specific; missing one can erase the lien. Confirm every date
            against the current statute or a construction attorney in {row.state}.
            Rules last verified December 13, 2026.
          </p>
        </div>
      )}
    </>
  );
}
