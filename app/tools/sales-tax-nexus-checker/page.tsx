import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { ToolPage } from "@/components/ToolPage";
import { SalesTaxNexusChecker } from "@/components/calculators/SalesTaxNexusChecker";
import { getTool } from "@/lib/tools";
import { NEXUS_STATES } from "@/lib/nexus-data";

const tool = getTool("sales-tax-nexus-checker")!;
const url = `${SITE_URL}/tools/${tool.slug}`;

export const metadata: Metadata = {
  title: "Sales Tax Nexus Checker — All 50 States, Free",
  description:
    "Cross $100,000 in a state and you may owe sales tax there. Check economic nexus thresholds, transaction tests, and marketplace rules for every state.",
  alternates: { canonical: url },
  openGraph: {
    title: `Sales Tax Nexus Checker | ${SITE_NAME}`,
    description:
      "Enter sales by state and see where you likely must register and collect sales tax — thresholds, periods, and marketplace rules shown.",
    url,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "USA Attorneys" }],
  },
};

const faqs = [
  {
    q: "What is economic nexus?",
    a: "Since the Supreme Court's 2018 Wayfair decision, a state can require a remote seller with no physical presence to register and collect sales tax based on sales volume alone. Most states draw the line at $100,000 of sales in a year; California, New York, and Texas use $500,000; Alabama and Mississippi use $250,000.",
  },
  {
    q: "Do marketplace sales count toward the threshold?",
    a: "It depends on the state. Some count marketplace-facilitator sales in the threshold even though the marketplace collects the tax; others exclude them. The checker applies each state's treatment and labels conditional rules — Pennsylvania and Louisiana had conflicting guidance in our check, so confirm those with the state.",
  },
  {
    q: "What about the 200-transaction test?",
    a: "Fifteen jurisdictions still trigger nexus at $100,000 in sales OR 200 transactions. Connecticut and New York require BOTH tests together. Several states repealed the transaction test recently — Kentucky and Illinois in 2026, Utah in 2025 — and the checker reflects those repeals.",
  },
  {
    q: "I have inventory or an employee in a state. Does the threshold matter?",
    a: "No. Physical presence — office, employee, inventory in a warehouse — creates nexus regardless of sales volume. Mark the physical-presence box in the checker and treat registration as likely.",
  },
  {
    q: "Which sales period do I enter?",
    a: "The period the state measures: most use current or previous calendar year, some previous year only, and a few rolling 12 months tested quarterly. The result line names the period for each state so you can re-enter the right window.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      h1={<>Sales Tax Nexus <em>Checker</em></>}
      heroAnswer="Cross $100,000 of sales into a state and you may have to register and collect sales tax there — even with no office, no employees, and no warehouse in that state. Add the states you ship to, enter direct and marketplace sales, and see where you likely have nexus, where you are approaching, and where you are safely below. Thresholds last verified December 13, 2026."
      calculator={<SalesTaxNexusChecker />}
      howItWorks={
        <>
          <h2>The $100,000 Line Most Sellers Cross Without Noticing</h2>
          <p>
            Economic nexus does not send a warning letter. You cross a
            state&apos;s threshold in March, keep selling, and the liability
            — tax you should have collected, plus penalties and interest —
            quietly becomes yours. The fix is boring and cheap: check your
            sales by state against every threshold before the state does.
          </p>
          <h2>How This Checker Works</h2>
          <ul className="check-list">
            <li><strong>Counted sales</strong> follow each state&apos;s rule: marketplace sales included or excluded, gross vs retail vs taxable measure.</li>
            <li><strong>Logic matters:</strong> OR states trigger on sales or transactions; Connecticut and New York require both.</li>
            <li><strong>Approaching = 80%+</strong> of the sales threshold, so you can register before you cross, not after.</li>
            <li><strong>Physical presence</strong> overrides thresholds entirely.</li>
          </ul>
          <h2>Economic Nexus Thresholds by State</h2>
          <table>
            <thead>
              <tr><th>State</th><th>Sales threshold</th><th>Transactions</th><th>Period</th><th>Marketplace counted</th></tr>
            </thead>
            <tbody>
              {NEXUS_STATES.map((s) => (
                <tr key={s.code}>
                  <td>{s.state}</td>
                  <td>{s.sales_threshold_usd ? `$${s.sales_threshold_usd.toLocaleString("en-US")}` : "No statewide tax"}</td>
                  <td>{s.transaction_threshold ? `${s.transaction_threshold} (${s.logic})` : "—"}</td>
                  <td>{(s.measurement_period || "—").replaceAll("_", " ")}</td>
                  <td>{s.marketplace_sales_counted.replaceAll("_", " ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Source: Sales Tax Institute Economic Nexus State Chart (as of
            August 1, 2026), cross-checked against state revenue guidance.
            Alaska has no statewide sales tax, but ARSSTC member local
            jurisdictions apply a $100,000 threshold. Related:{" "}
            <Link href="/business-lawyer">business lawyers</Link> and the{" "}
            <Link href="/tools/mechanics-lien-deadline-calculator">mechanics lien deadline calculator</Link>.
          </p>
        </>
      }
      faqs={faqs}
      blogLinks={[
        { href: "/blog/retainer-agreement-clauses-to-read-before-signing", anchor: "retainer agreement clauses to read before signing" },
      ]}
      relatedSlugs={["mechanics-lien-deadline-calculator", "attorney-fee-calculator", "final-paycheck-deadline-checker"]}
    />
  );
}
