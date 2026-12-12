import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { ToolPage } from "@/components/ToolPage";
import { MechanicsLienCalculator } from "@/components/calculators/MechanicsLienCalculator";
import { getTool } from "@/lib/tools";
import { LIEN_STATES } from "@/lib/lien-data";

const tool = getTool("mechanics-lien-deadline-calculator")!;
const url = `${SITE_URL}/tools/${tool.slug}`;

export const metadata: Metadata = {
  title: "Mechanics Lien Deadline Calculator by State — Free",
  description:
    "Miss one date and the lien dies. Check preliminary notice, lien recording, and enforcement deadlines in all 50 states + DC, with the statute behind every date.",
  alternates: { canonical: url },
  openGraph: {
    title: `Mechanics Lien Deadline Calculator | ${SITE_NAME}`,
    description:
      "Preliminary notice, recording, and foreclosure deadlines by state and role — with days remaining and the statute cited.",
    url,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "USA Attorneys" }],
  },
};

const faqs = [
  {
    q: "How long do I have to file a mechanics lien?",
    a: "It depends on the state, your role, and the project. California generally allows 90 days after completion (shortened by a recorded notice of completion), Florida 90 days after your last furnishing, Arizona 120 days after completion, and Texas uses a monthly 15th-day formula. The calculator applies your state's rule to your dates and cites the statute.",
  },
  {
    q: "What happens if I miss the preliminary notice deadline?",
    a: "In many states a late preliminary notice is lookback-limited rather than fatal — in California, for example, a late notice covers only work furnished in the 20 days before service. In other states, missing a required notice can erase lien rights for earlier work. Send the notice as soon as the deadline passes anyway, and get advice on what it still protects.",
  },
  {
    q: "Can I lien a public or federal project?",
    a: "Generally no — public property cannot be liened. On federal projects the Miller Act payment bond replaces the lien: second-tier claimants must give written notice to the prime within 90 days of last furnishing and sue on the bond within 1 year. State public projects use state Little Miller Act bond rules, which vary.",
  },
  {
    q: "Does residential work have shorter deadlines?",
    a: "Often, yes. Texas residential deadlines run one month shorter, New York single-family recording is 4 months instead of 8, and several states add homeowner disclosure notices. Select the residential project type in the calculator and read the state note in the table below.",
  },
  {
    q: "What shortens my lien deadline without telling me?",
    a: "A recorded notice of completion or cessation (California, Arizona, Nevada and others), an owner's contest or demand notice that forces early suit (Florida, Georgia, Illinois, Ohio and others), and contract terms in some states. That is why the calculator asks for the notice-of-completion date.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      h1={<>Mechanics Lien Deadline <em>Calculator</em></>}
      heroAnswer="A mechanics lien is a deadline machine: preliminary notice, recording, and foreclosure suit each have their own clock, and missing one can erase the whole lien. Pick your state and role, enter your first and last furnishing dates, and get every deadline with days remaining and the statute behind it. Coverage: all 50 states + DC for private projects, plus federal Miller Act bond deadlines. Rules last verified December 13, 2026."
      calculator={<MechanicsLienCalculator />}
      howItWorks={
        <>
          <h2>Miss One Date and the Lien Dies</h2>
          <p>
            You did the work. The check never came. A mechanics lien turns
            that unpaid invoice into a claim against the property itself —
            but only if three separate deadlines are hit in order: the{" "}
            <strong>preliminary notice</strong>, the{" "}
            <strong>lien recording</strong>, and the{" "}
            <strong>foreclosure suit</strong>. Each state sets its own
            clocks, counted from different events: first furnishing, last
            furnishing, project completion, or recording.
          </p>
          <h2>How This Calculator Works</h2>
          <ul className="check-list">
            <li><strong>State + role + project type</strong> select the rule set — prime, sub, supplier, and laborer deadlines differ, and residential work is often shorter.</li>
            <li><strong>Your dates</strong> drive the arithmetic: first furnishing for preliminary notice, last furnishing or completion for recording, recording for enforcement.</li>
            <li><strong>Formula states</strong> (Texas monthly 15th-day, Massachusetts two-step) show the rule text and, for Texas, the computed date.</li>
            <li><strong>Public and federal jobs</strong> route to payment-bond deadlines instead of a lien.</li>
          </ul>
          <h2>Deadlines by State (Summary)</h2>
          <p>
            Commercial private-project summary. Residential, role, and
            notice-of-completion variations are in the calculator result.
            States marked * had conflicting sources in our December 13, 2026
            check — verify those in the statute text.
          </p>
          <table>
            <thead>
              <tr><th>State</th><th>Preliminary notice</th><th>Record lien</th><th>Enforce</th></tr>
            </thead>
            <tbody>
              {LIEN_STATES.map((s) => (
                <tr key={s.code}>
                  <td>{s.state}{s.verified ? "" : " *"}</td>
                  <td>{s.preliminary_notice.rule_text}</td>
                  <td>{s.lien_recording.rule_text}</td>
                  <td>{s.enforcement.rule_text}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Sources: Seyfarth Shaw 50 State Lien Law Notice Requirements
            (2025 update) via the ClauseAudit state table, cross-checked
            against ReferenceSource, with official-legislature spot checks.
            Miller Act: 40 U.S.C. §§ 3131–3133. General information only —
            confirm against the current statute before relying on a date.
            Related: <Link href="/business-lawyer">business lawyers</Link> and{" "}
            <Link href="/tools/attorney-fee-calculator">attorney fee calculator</Link>.
          </p>
        </>
      }
      faqs={faqs}
      blogLinks={[
        { href: "/blog/retainer-agreement-clauses-to-read-before-signing", anchor: "retainer agreement clauses to read before signing" },
      ]}
      relatedSlugs={["attorney-fee-calculator", "final-paycheck-deadline-checker", "sales-tax-nexus-checker"]}
    />
  );
}
