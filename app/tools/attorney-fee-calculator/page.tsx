import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { ToolPage } from "@/components/ToolPage";
import { AttorneyFeeCalculator } from "@/components/calculators/AttorneyFeeCalculator";
import { getTool } from "@/lib/tools";

const tool = getTool("attorney-fee-calculator")!;
const url = `${SITE_URL}/tools/${tool.slug}`;

export const metadata: Metadata = {
  title: "Attorney Fee Calculator — Net Settlement After Fees",
  description:
    "Your settlement is $100,000. Your check won't be. Enter the gross settlement, contingency fee, case costs and liens to see the attorney fee, total deductions and your net payout — math shown.",
  alternates: { canonical: url },
  openGraph: {
    title: `Attorney Fee Calculator | ${SITE_NAME}`,
    description:
      "Calculate the contingency attorney fee, case costs, medical liens and net settlement you actually keep — including the gross-vs-net fee clause most clients never check.",
    url,
    type: "website",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: "USA Attorneys" },
    ],
  },
};

const faqs = [
  {
    q: "How much do personal injury lawyers take from a settlement?",
    a: "Most personal injury attorneys work on contingency: commonly about 33.3% (one-third) if the case settles before a lawsuit is filed, rising to about 40% after filing or as trial approaches. Case costs, medical liens, and insurance reimbursement claims come out on top of the fee. Some states cap contingency fees in specific case types such as medical malpractice or workers' compensation, so the signed retainer agreement and state law control your exact percentage.",
  },
  {
    q: "What is the difference between a fee on the gross and a fee on the net?",
    a: "A gross-fee clause applies the percentage to the full settlement before case costs are deducted. A net-of-costs clause deducts case costs first, then applies the percentage to the smaller remainder. On a $100,000 settlement with $2,500 in case costs at 33.33%, the gross method produces a $33,330 fee and the net method about $32,497 — an $833 difference created by one contract sentence. This calculator compares both methods on your numbers.",
  },
  {
    q: "What case costs are deducted from a settlement?",
    a: "Typical case costs include court filing fees, medical-record charges, expert witness fees, deposition transcripts, investigator costs, and mediation fees. Many firms advance these costs during the case and recover them from the settlement. Costs are separate from the attorney fee, and whether they are deducted before or after the fee percentage is applied depends on your agreement.",
  },
  {
    q: "Why are medical liens deducted from my settlement?",
    a: "If a hospital, doctor, or health plan paid for accident-related treatment, they may hold a lien or reimbursement claim against your recovery. Medicare, Medicaid, ERISA plans, and hospital liens each follow different rules, and lien amounts are often negotiable — a reduced lien goes straight into your net. Always ask which liens your attorney has negotiated before the final disbursement.",
  },
  {
    q: "Do I pay attorney fees if I lose my case?",
    a: "Under a standard contingency agreement, no attorney fee is owed if there is no recovery. Case costs are different: some agreements make the client responsible for costs even after a loss, while many firms absorb them. That clause is worth reading before you sign, not after the verdict.",
  },
  {
    q: "Can I negotiate the contingency fee percentage?",
    a: "Often, yes — especially on larger or clearer-liability cases, and especially the details: the pre-suit vs post-filing percentages, whether the fee is on the gross or net of costs, who pays costs after a loss, and whether the percentage drops if the case settles quickly. Get every agreed term in the written retainer; verbal promises do not survive a settlement statement.",
  },
  {
    q: "What should a settlement statement show before I sign a release?",
    a: "A proper settlement/disbursement statement lists the gross recovery, the attorney fee and how it was calculated, every case cost, every lien and reimbursement claim with any negotiated reductions, and your exact net. If any line is unexplained, ask before signing the release — after disbursement, correcting the math is far harder.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      h1={
        <>
          Attorney Fee <em>Calculator</em>
        </>
      }
      heroAnswer="An attorney fee calculator shows what you actually keep from a settlement after the contingency fee, case costs, medical liens, and insurance reimbursement claims are deducted. Enter your gross settlement, fee percentage, and deductions to see the attorney fee in dollars, total deductions, your net payout, your share of the gross — and how much the gross-vs-net fee clause in your retainer agreement is worth."
      calculator={<AttorneyFeeCalculator />}
      howItWorks={
        <>
          <h2>Your Settlement Is $100,000. Your Check Won&apos;t Be.</h2>
          <p>
            Settlement headlines quote the gross number. Your bank account
            receives the net — after the contingency fee, case costs,
            medical liens, and reimbursement claims have each taken their
            share. On a typical $100,000 personal injury settlement with a
            one-third fee, $2,500 in case costs, and $12,000 in medical
            liens, the client&apos;s check is about{" "}
            <strong>$52,170</strong> — barely half the headline. That is not
            automatically unfair; it is simply math most clients never see
            until the settlement statement arrives.
          </p>
          <p>
            This calculator puts that math in front of you{" "}
            <strong>before</strong> you accept an offer or sign a retainer.
            Run your expected range from our{" "}
            <Link href="/tools/personal-injury-settlement-calculator">
              personal injury settlement calculator
            </Link>{" "}
            or{" "}
            <Link href="/tools/car-accident-settlement-calculator">
              car accident settlement calculator
            </Link>{" "}
            through it, and negotiate from the net number — the only number
            that pays your bills.
          </p>
          <h2>Typical Contingency Fee Percentages</h2>
          <ul className="check-list">
            <li>
              <strong>About 33.3% (one-third)</strong> — the common pre-suit
              rate when a case settles without filing a lawsuit.
            </li>
            <li>
              <strong>About 40%</strong> — the common rate after a lawsuit is
              filed, through discovery, mediation, or trial preparation.
            </li>
            <li>
              <strong>State caps in some case types</strong> — medical
              malpractice, workers&apos; compensation, and claims involving
              minors are capped or court-supervised in many states. Our{" "}
              <Link href="/blog/how-much-does-a-medical-malpractice-lawyer-cost-2026">
                medical malpractice attorney cost guide
              </Link>
              ,{" "}
              <Link href="/blog/how-much-does-a-wrongful-death-lawyer-cost-2026">
                wrongful death attorney cost guide
              </Link>
              , and{" "}
              <Link href="/blog/how-much-does-a-birth-injury-lawyer-cost-2026">
                birth injury lawyer cost guide
              </Link>{" "}
              break down those fee structures.
            </li>
            <li>
              <strong>No recovery, no fee</strong> — the standard contingency
              promise. Case costs after a loss depend on your contract.
            </li>
          </ul>
          <h2>The Gross-vs-Net Fee Trap</h2>
          <p>
            Two clients can sign the same 33.33% fee and pay different
            amounts. If the fee is calculated on the{" "}
            <strong>gross settlement</strong>, the percentage applies before
            case costs come out. If it is calculated{" "}
            <strong>net of case costs</strong>, costs are deducted first and
            the percentage applies to what remains. On $100,000 with $2,500
            in costs, that single clause is worth about{" "}
            <strong>$833</strong>; on a larger case with expert-heavy costs,
            it can be worth five figures. The calculator above always shows
            both methods, whichever one your agreement uses.
          </p>
          <h2>Case Costs, Liens, and Subrogation</h2>
          <p>
            The fee is only the first deduction. <strong>Case costs</strong>{" "}
            — filing fees, records, experts, depositions — are usually
            advanced by the firm and repaid from the settlement.{" "}
            <strong>Medical liens</strong> from hospitals and providers, and{" "}
            <strong>subrogation/reimbursement claims</strong> from health
            insurers, Medicare, or Medicaid, can be as large as the fee
            itself. The good news: liens are frequently negotiable, and
            every dollar negotiated down is a dollar added to your net. If
            you also took a settlement advance, add its repayment here — and
            check its true cost with the{" "}
            <Link href="/tools/car-accident-settlement-loan-calculator">
              settlement loan calculator
            </Link>{" "}
            before borrowing more.
          </p>
          <h2>Retainer Clauses to Check Before Signing</h2>
          <ul className="check-list">
            <li>Pre-suit and post-filing percentages, and what triggers the increase.</li>
            <li>Fee on the gross settlement or net of case costs.</li>
            <li>Who pays case costs if the case is lost or dropped.</li>
            <li>Whether lien negotiation is included in the fee.</li>
            <li>How co-counsel or referral fees are split — they should not raise your total percentage without disclosure.</li>
            <li>Any state fee cap that applies to your case type.</li>
          </ul>
          <p>
            Our{" "}
            <Link href="/blog/retainer-agreement-clauses-to-read-before-signing">
              retainer agreement clauses guide
            </Link>{" "}
            walks through each of these in plain language. Estimate only —
            not legal advice; your signed agreement and state law control.
            Compare attorneys through our{" "}
            <Link href="/personal-injury-lawyer">
              personal injury lawyer directory
            </Link>{" "}
            and ask each one to show your net, not just their percentage.
          </p>
        </>
      }
      faqs={faqs}
      blogLinks={[
        {
          href: "/blog/how-much-does-a-medical-malpractice-lawyer-cost-2026",
          anchor: "medical malpractice attorney cost and state fee caps",
        },
        {
          href: "/blog/how-much-does-a-wrongful-death-lawyer-cost-2026",
          anchor: "wrongful death attorney cost: the fee most clients never ask about",
        },
        {
          href: "/blog/how-much-does-a-birth-injury-lawyer-cost-2026",
          anchor: "birth injury lawyer cost: one clause can change what your child keeps",
        },
        {
          href: "/blog/retainer-agreement-clauses-to-read-before-signing",
          anchor: "retainer agreement clauses to read before signing",
        },
      ]}
      relatedSlugs={[
        "personal-injury-settlement-calculator",
        "car-accident-settlement-calculator",
        "car-accident-settlement-loan-calculator",
      ]}
    />
  );
}
