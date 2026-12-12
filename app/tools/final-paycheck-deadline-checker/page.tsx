import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { ToolPage } from "@/components/ToolPage";
import { FinalPaycheckCalculator } from "@/components/calculators/FinalPaycheckCalculator";
import { getTool } from "@/lib/tools";
import { PAYCHECK_STATES } from "@/lib/paycheck-data";

const tool = getTool("final-paycheck-deadline-checker")!;
const url = `${SITE_URL}/tools/${tool.slug}`;

export const metadata: Metadata = {
  title: "Final Paycheck Deadline Checker by State — Free",
  description:
    "Your last check has a legal deadline. Check when your final paycheck and unused PTO must be paid in all 50 states + DC — fired, laid off, or quit.",
  alternates: { canonical: url },
  openGraph: {
    title: `Final Paycheck Deadline Checker | ${SITE_NAME}`,
    description:
      "Fired, laid off, or quit — your state sets the final-pay deadline and the PTO payout rule. Check both in seconds.",
    url,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "USA Attorneys" }],
  },
};

const faqs = [
  {
    q: "How long does an employer have to give me my final paycheck?",
    a: "It depends on the state and how the job ended. California requires immediate payment on discharge; Texas allows 6 calendar days after discharge; many states use the next regular payday; Alabama, Florida, Georgia, and Mississippi have no state final-pay deadline, so the next regular payday is the practical baseline. The checker applies your state's rule to your last day and next payday.",
  },
  {
    q: "Does quitting with notice change the deadline?",
    a: "In a few states, yes. California pays at the time of quitting if you gave at least 72 hours' notice, otherwise within 72 hours. Oregon and Hawaii also reward notice with faster payment. Most states treat quit and fired the same: next regular payday.",
  },
  {
    q: "Must my employer pay out unused vacation or PTO?",
    a: "In 10 states accrued vacation payout is generally required by law (including California, Colorado, Illinois, and Massachusetts). In 7 more it is required unless a clear written forfeiture policy says otherwise. Everywhere else it depends on employer policy, contract, or collective bargaining agreement. The checker shows your state's category and values your hours.",
  },
  {
    q: "What if my final paycheck is late?",
    a: "Several states impose waiting-time penalties — California, for example, adds a day's wages for each day late, up to 30 days, for willful nonpayment. You can also file a wage claim with your state labor department, usually free. Penalty notes in the checker are summaries; confirm the amount with the agency or an employment attorney.",
  },
  {
    q: "Does federal law set a final paycheck deadline?",
    a: "No. The FLSA does not require immediate final pay. If the regular payday for your last pay period has passed and you still have not been paid, the U.S. Department of Labor directs workers to its Wage and Hour Division or the state labor department.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      h1={<>Final Paycheck Deadline <em>Checker</em></>}
      heroAnswer="Your last check has a legal deadline — and in some states, every late day adds a penalty. Pick your state, how the job ended, and your last day to see the exact deadline, whether unused PTO must be paid, and what happens if the employer is late. Coverage: all 50 states + DC. Rules last verified December 13, 2026."
      calculator={<FinalPaycheckCalculator />}
      howItWorks={
        <>
          <h2>The Check They Hope You Forget to Chase</h2>
          <p>
            Final pay is where small employers cut corners: the check
            drifts to the next cycle, the PTO quietly vanishes, the
            commission is &ldquo;still being calculated.&rdquo; State law
            sets a hard deadline for most of this — immediate on discharge
            in California, 6 days in Texas, next regular payday in most
            states — and a handful of states fine the employer for every
            late day.
          </p>
          <h2>How This Checker Works</h2>
          <ul className="check-list">
            <li><strong>Separation type matters:</strong> fired, laid off, quit with notice, and quit without notice can have different clocks.</li>
            <li><strong>Next payday matters:</strong> most states anchor to it, some cap it (earlier of payday or N days), a few floor it (later of the two).</li>
            <li><strong>PTO is separate:</strong> the checker values your unused hours and shows whether your state requires payout.</li>
            <li><strong>No fixed date states</strong> (Michigan, Ohio, South Carolina) show the statutory rule instead of inventing a date.</li>
          </ul>
          <h2>Final Pay Rules by State (Summary)</h2>
          <table>
            <thead>
              <tr><th>State</th><th>Fired / laid off</th><th>Quit</th><th>Unused PTO</th></tr>
            </thead>
            <tbody>
              {PAYCHECK_STATES.map((s) => (
                <tr key={s.abbr}>
                  <td>{s.state}</td>
                  <td>{s.fired_or_laid_off.rule}</td>
                  <td>{s.quit.rule}</td>
                  <td>{s.unused_pto_vacation.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Deadlines cross-checked across state tables linked to official
            statutes/agencies, with conflicts resolved against official text
            (CA, MA, MI, ND, OH, OR, SC, TX, WV). Exceptions for commissions,
            bonuses, seasonal work, contracts, and collective bargaining
            agreements are not fully coded. Related:{" "}
            <Link href="/workers-compensation-attorney">workers&apos; comp attorneys</Link>{" "}
            and the <Link href="/tools/lost-wages-calculator">lost wages calculator</Link>.
          </p>
        </>
      }
      faqs={faqs}
      blogLinks={[
        { href: "/blog/how-much-does-workers-comp-attorney-cost-2026", anchor: "how much a workers' comp attorney costs" },
      ]}
      relatedSlugs={["lost-wages-calculator", "workers-comp-settlement-calculator", "mechanics-lien-deadline-calculator"]}
    />
  );
}
