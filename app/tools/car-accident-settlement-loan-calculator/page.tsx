import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { ToolPage } from "@/components/ToolPage";
import { SettlementLoanCalculator } from "@/components/calculators/SettlementLoanCalculator";
import { getTool } from "@/lib/tools";

const tool = getTool("car-accident-settlement-loan-calculator")!;
const url = `${SITE_URL}/tools/${tool.slug}`;

export const metadata: Metadata = {
  title: "Car Accident Settlement Loan Calculator — Free",
  description:
    "A $5,000 settlement cash advance can cost far more than $5,000 by payout day. Enter the advance, monthly rate, fees and expected settlement to see total repayment and what you actually keep.",
  alternates: { canonical: url },
  openGraph: {
    title: `Car Accident Settlement Loan Calculator | ${SITE_NAME}`,
    description:
      "See the real cost of a car accident settlement loan or cash advance: total repayment, funding cost, break-even settlement, and net to you — math shown.",
    url,
    type: "website",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: "USA Attorneys" },
    ],
  },
};

const faqs = [
  {
    q: "What is a car accident settlement loan?",
    a: "It is usually not a traditional loan at all. A funding company gives you a cash advance against your expected car accident settlement, and is repaid out of the settlement proceeds when the case resolves. Because repayment depends on the case outcome, it is commonly sold as pre-settlement funding or a settlement cash advance rather than a bank loan — which also means consumer-loan protections may not apply the same way in every state.",
  },
  {
    q: "What does non-recourse mean on a settlement advance?",
    a: "Non-recourse means that if you lose the case or recover nothing, you generally owe the funding company nothing — they took the risk on the outcome. The trade-off is price: that risk is exactly why monthly rates and fees on settlement advances are far higher than ordinary credit. Always confirm the non-recourse term in the actual contract, including what happens if the settlement is smaller than the repayment.",
  },
  {
    q: "How much does a settlement cash advance really cost?",
    a: "It depends on the monthly rate, fees, compounding, and — most of all — time. At 2% per month compounding, a $5,000 advance with a $250 fee repaid after 12 months costs about $6,660; after 24 months it is about $8,440. The calculator above runs your exact contract numbers and shows the funding cost separately from the cash you received.",
  },
  {
    q: "How much can I borrow against my car accident settlement?",
    a: "Funding companies typically advance only a fraction of the expected case value — often roughly 10–20% — after reviewing liability, insurance coverage, and treatment records with your attorney's cooperation. Borrowing a larger share raises the risk that fees and interest consume your entire net recovery, which is why this calculator warns when the advance exceeds about 20% of the expected gross settlement.",
  },
  {
    q: "Do I need a lawyer to get settlement funding?",
    a: "In practice, almost always yes. Funding companies underwrite the case through your attorney, need case documents, and require the attorney to acknowledge the repayment obligation from settlement proceeds. If you do not have an attorney yet, start with a free consultation — it also protects you from signing a funding contract nobody has reviewed.",
  },
  {
    q: "What are cheaper alternatives to a settlement loan?",
    a: "Ask medical providers about treatment on a lien or payment plans, negotiate bills, check disability or wage-replacement benefits, use health insurance or MedPay/PIP coverage if available, ask your attorney about case-cost arrangements, and compare any credit you qualify for — even a credit card is often cheaper than monthly-compounding settlement funding. An advance should be the last resort, sized as small as possible.",
  },
  {
    q: "Will a settlement advance hurt my case?",
    a: "It does not change what the insurer owes, but it can change your decisions: a growing repayment balance pressures some people to settle early and cheap, and in some situations funding arrangements can become discoverable in litigation. Discuss timing and disclosure with your attorney before signing.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      h1={
        <>
          Car Accident Settlement Loan <em>Calculator</em>
        </>
      }
      heroAnswer="A car accident settlement loan — usually pre-settlement funding or a cash advance against your claim — is repaid from your settlement, with monthly fees that grow the longer the case takes. Enter the advance, monthly rate, fees, months until settlement, and your expected gross settlement to see the total repayment, the true funding cost, the break-even settlement, and what you actually keep after the attorney fee, case costs, and liens."
      calculator={<SettlementLoanCalculator />}
      howItWorks={
        <>
          <h2>The Advance Is Easy. The Repayment Math Is the Trap.</h2>
          <p>
            Settlement funding is sold on speed: cash in days, no credit
            check, nothing owed if you lose. What the ads skip is the
            repayment schedule. The balance typically grows{" "}
            <strong>every month</strong> — often compounding — while your
            case moves at court speed, not yours. A modest advance taken
            early in a slow case can quietly become the largest single
            deduction from your settlement, bigger than your medical liens.
          </p>
          <p>
            This calculator forces the whole picture onto one screen: cash
            received, funding cost, total repayment, attorney fee, case
            costs, liens, and the only number that matters —{" "}
            <strong>net to you</strong>. It also computes your{" "}
            <strong>break-even gross settlement</strong>: the amount your
            case must reach before you keep a single dollar after every
            deduction. If that break-even number is close to — or above —
            your realistic settlement range, the advance is too big.
          </p>
          <h2>How Settlement Loans and Cash Advances Work</h2>
          <p>
            Despite the name, a &ldquo;loan on a car accident
            settlement&rdquo; is usually a <strong>non-recourse cash
            advance</strong>: the funding company buys a share of your
            future recovery. They review liability, insurance limits, and
            medical records through your attorney, advance a fraction of
            the expected value, and get repaid from the settlement proceeds
            before you receive your share. If the case recovers nothing,
            a genuinely non-recourse contract means you owe nothing.
          </p>
          <p>
            That risk transfer is the product — and it is priced like it.
            Monthly rates of a few percent, origination and servicing fees,
            and compounding are common in this market, and regulation
            varies sharply by state: some states cap rates or require
            specific disclosures and attorney acknowledgments, others
            barely regulate funding at all. Terms vary by state, company,
            and contract, so the only numbers that count are the ones in
            your agreement&apos;s repayment schedule.
          </p>
          <h2>The Cost Traps to Check Before Signing</h2>
          <ul className="check-list">
            <li>
              <strong>Monthly, not annual:</strong> a &ldquo;2% rate&rdquo;
              usually means 2% per month — 24% a year before compounding.
            </li>
            <li>
              <strong>Compounding:</strong> fees financed into the balance
              then charged interest on top of interest.
            </li>
            <li>
              <strong>Time:</strong> every month of insurer delay is billed
              to you. Run the calculator at 6, 12, and 24 months.
            </li>
            <li>
              <strong>Stacked fees:</strong> origination, application,
              servicing, and delivery fees can add hundreds before interest
              starts.
            </li>
            <li>
              <strong>Size:</strong> borrowing above roughly 10–20% of the
              expected gross settlement is where advances start swallowing
              the whole net recovery.
            </li>
            <li>
              <strong>Pressure to settle cheap:</strong> a growing balance
              can push you toward the insurer&apos;s first low offer —
              exactly what the funding was supposed to help you avoid.
            </li>
          </ul>
          <h2>Who Qualifies — and Who Should Walk Away</h2>
          <p>
            Funding companies look for clear liability, an insured
            defendant, documented treatment, and an attorney willing to
            cooperate with underwriting. Weak liability, disputed fault,
            low policy limits, or no attorney usually means denial — or
            worse terms. And if your expected settlement is small, the
            honest answer is often that no advance size is safe: fees alone
            can erase a minor claim. Compare the advance against your
            realistic range from the{" "}
            <Link href="/tools/car-accident-settlement-calculator">
              car accident settlement calculator
            </Link>{" "}
            and the payout patterns in our{" "}
            <Link href="/blog/average-car-accident-settlement-2026">
              average car accident settlement guide
            </Link>{" "}
            before you sign anything.
          </p>
          <h2>Cheaper Alternatives Worth Trying First</h2>
          <ul className="check-list">
            <li>
              Medical treatment on a lien, or negotiated payment plans with
              providers.
            </li>
            <li>
              MedPay, PIP, health insurance, or disability/wage-replacement
              benefits you may already qualify for.
            </li>
            <li>
              Asking your attorney which case costs they advance and how
              liens can be negotiated down at settlement.
            </li>
            <li>
              Ordinary credit you already qualify for — compare its true
              annual cost against monthly-compounding funding.
            </li>
            <li>
              A smaller advance, taken later, once the settlement timeline
              is clearer. Months are the most expensive ingredient.
            </li>
          </ul>
          <p>
            Estimate only — not legal or financial advice. We do not
            recommend any lender or funding company, and no calculator can
            promise approval or a settlement amount. Have your attorney
            review any funding contract, and find one through our{" "}
            <Link href="/personal-injury-lawyer">
              personal injury lawyer directory
            </Link>{" "}
            if you do not have one yet.
          </p>
        </>
      }
      faqs={faqs}
      blogLinks={[
        {
          href: "/blog/car-accident-settlement-loan-2026",
          anchor: "car accident settlement loans explained: costs, traps, and alternatives",
        },
        {
          href: "/blog/average-car-accident-settlement-2026",
          anchor: "average car accident settlement amounts in 2026",
        },
        {
          href: "/tools/car-accident-settlement-calculator",
          anchor: "car accident settlement calculator: what is the claim worth?",
        },
        {
          href: "/blog/personal-injury-settlement-timeline-month-by-month",
          anchor: "personal injury settlement timeline, month by month",
        },
        {
          href: "/blog/insurance-company-lowball-settlement-offer-2026",
          anchor: "the insurance company's lowball settlement offer playbook",
        },
      ]}
      relatedSlugs={[
        "car-accident-settlement-calculator",
        "personal-injury-settlement-calculator",
        "lost-wages-calculator",
      ]}
    />
  );
}
