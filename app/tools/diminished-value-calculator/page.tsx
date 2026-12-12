import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { ToolPage } from "@/components/ToolPage";
import { DiminishedValueCalculator } from "@/components/calculators/DiminishedValueCalculator";
import { getTool } from "@/lib/tools";

const tool = getTool("diminished-value-calculator")!;
const url = `${SITE_URL}/tools/${tool.slug}`;

export const metadata: Metadata = {
  title: "Diminished Value Calculator — Free 17c + Market Estimate",
  description:
    "Your car was repaired. Its value wasn't. Estimate diminished value after an accident with the insurer 17c formula and real post-repair market quotes — math shown.",
  alternates: { canonical: url },
  openGraph: {
    title: `Diminished Value Calculator | ${SITE_NAME}`,
    description:
      "How much value did your car lose from the accident history alone? Run the 17c formula against market quotes and see a recommended claim range.",
    url,
    type: "website",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: "USA Attorneys" },
    ],
  },
};

const faqs = [
  {
    q: "What is diminished value after a car accident?",
    a: "It is the drop in your car's market value caused by the accident history itself, even after a proper repair. Two identical cars — one with a clean history, one with a reported collision — do not sell for the same price. That difference is diminished value, and in many situations the at-fault driver's insurer can be asked to pay it on top of the repair bill.",
  },
  {
    q: "What is the 17c formula?",
    a: "It is a formula insurers commonly use, named after paragraph 17(c) of a 2002 Georgia court order in a State Farm class action. Base loss is capped at 10% of the pre-accident value, then multiplied by a damage modifier (0 to 1) and a mileage modifier (1.0 under 20,000 miles down to 0 at 100,000+ miles). It is a starting point for negotiation, not a law of nature — and it frequently understates what buyers actually deduct for an accident history.",
  },
  {
    q: "How do I prove diminished value?",
    a: "Market evidence beats formulas: one or two written post-repair value quotes from dealers or an independent appraiser, the final repair invoice, pre-accident valuation printouts (KBB/Edmunds/NADA), photos, and the accident report. The strongest file shows what the car was worth before, what the same car is offered after repair, and lets the subtraction speak.",
  },
  {
    q: "Can I claim diminished value from my own insurance company?",
    a: "That is a first-party claim, and many states and policies restrict or exclude it. Third-party claims against the at-fault driver's insurer are generally the stronger route. Georgia is a notable exception where first-party diminished value is more available. Read your policy and check your state's rules before assuming either way.",
  },
  {
    q: "How much diminished value is worth claiming?",
    a: "As a rule of thumb: $2,000 or more justifies a full documented demand; $500–$2,000 is worth a short written ask with quotes attached; under $500, weigh your time. Newer cars, low mileage, structural damage, and a high pre-accident value produce the largest claims. A paid appraisal only makes sense when the likely recovery comfortably exceeds its cost.",
  },
  {
    q: "When should I make the diminished value demand?",
    a: "After repairs are complete and you have post-repair quotes, but well within your state's property-damage limitations period. Send the demand in writing with your evidence, keep copies of everything, and do not sign a general release for the property damage claim before the diminished value part is resolved — a broad release can waive it.",
  },
  {
    q: "Does diminished value apply if my car was totaled?",
    a: "Usually no — a total loss is paid at actual cash value, and the fight there is over that valuation, not post-repair value loss. If the insurer repaired a car whose repair cost approached its value, ask in writing why it was not treated as a total loss; that answer can matter to both claims.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      h1={
        <>
          Diminished Value <em>Calculator</em>
        </>
      }
      heroAnswer="Diminished value is what your car lost in resale value because of the accident history — even after a perfect repair. This calculator runs the insurer's 17c formula step by step, compares it with real post-repair market quotes, and gives a recommended claim range with a plain verdict on whether the claim is worth pursuing."
      calculator={<DiminishedValueCalculator />}
      howItWorks={
        <>
          <h2>Your Car Was Repaired. Its Value Wasn&apos;t.</h2>
          <p>
            The body shop did its job. The panels line up, the paint matches,
            and the insurer considers the property claim closed. But the
            accident is now on the car&apos;s history report forever, and
            every future buyer — and every dealer taking it in trade — will
            discount it for that. That discount is{" "}
            <strong>diminished value</strong>, and it is a real, claimable
            loss that insurers rarely volunteer to pay.
          </p>
          <p>
            This calculator shows both numbers side by side: the{" "}
            <strong>17c formula</strong> result insurers like to start from,
            and the <strong>market-based loss</strong> from actual post-repair
            quotes. When the two disagree — and they often do, badly — the
            market evidence is what moves an adjuster.
          </p>
          <h2>How the 17c Formula Works (and Why It Understates)</h2>
          <p>
            The formula comes from paragraph 17(c) of a 2002 Georgia court
            order involving State Farm. It takes{" "}
            <strong>10% of the pre-accident value as a hard cap</strong>,
            multiplies by a damage modifier (severe structural 1.00 down to
            no structural damage 0.00), then by a mileage modifier (1.00
            under 20,000 miles, stepping down to{" "}
            <strong>zero at 100,000 miles</strong>).
          </p>
          <ul className="check-list">
            <li>
              <strong>The 10% cap</strong> means even a nearly new car with
              frame damage cannot exceed a tenth of its value under 17c —
              while real buyers often deduct far more.
            </li>
            <li>
              <strong>The mileage cliff</strong> wipes the claim to $0 at
              100,000 miles, as if accident history stops mattering.
            </li>
            <li>
              <strong>It ignores your market:</strong> luxury cars, EVs, and
              enthusiast models lose value differently than the formula
              assumes.
            </li>
          </ul>
          <p>
            Treat 17c as the insurer&apos;s opening anchor. Your counter is
            evidence: written dealer or appraiser quotes for the repaired
            car, compared against its pre-accident value.
          </p>
          <h2>Third-Party vs First-Party: Who Pays Matters</h2>
          <p>
            A <strong>third-party claim</strong> — against the at-fault
            driver&apos;s insurer — is the standard route and is available in
            most states. A <strong>first-party claim</strong> against your
            own insurer is restricted or excluded in many states and
            policies; Georgia is the well-known exception. Uninsured and
            underinsured motorist coverage sits in between and depends on
            your policy wording. State law and your contract decide, which is
            why this page gives an estimate, not a promise.
          </p>
          <h2>The Evidence Checklist That Wins the Argument</h2>
          <ul className="check-list">
            <li>Pre-accident valuation: KBB, Edmunds, or NADA for your exact trim, options, and mileage.</li>
            <li>Final repair invoice and photos showing the damage and the repair quality.</li>
            <li>One or two written post-repair quotes from dealers or an independent appraiser.</li>
            <li>The accident/police report and the insurer&apos;s own damage estimate.</li>
            <li>A short written demand stating the amount, the math, and a response deadline.</li>
          </ul>
          <p>
            Do not sign a general property-damage release before this claim
            is resolved — broad release language can waive diminished value
            entirely. And keep the deadline in view: property claims have
            their own limitations period in every state.
          </p>
          <h2>How This Fits Your Whole Claim</h2>
          <p>
            Diminished value is one slice of a car accident recovery. Size
            the injury side with the{" "}
            <Link href="/tools/car-accident-settlement-calculator">
              car accident settlement calculator
            </Link>
            , compare payout patterns in our{" "}
            <Link href="/blog/average-car-accident-settlement-2026">
              average car accident settlement guide
            </Link>
            , and if a cash advance is on the table, run its true cost in the{" "}
            <Link href="/tools/car-accident-settlement-loan-calculator">
              settlement loan calculator
            </Link>{" "}
            before signing. If the insurer will not move, a local attorney
            from our{" "}
            <Link href="/personal-injury-lawyer">
              personal injury lawyer directory
            </Link>{" "}
            can tell you what your state allows.
          </p>
          <p>
            Estimate only — not legal or insurance advice. Diminished value
            availability, formulas, and deadlines vary by state and policy.
          </p>
        </>
      }
      faqs={faqs}
      blogLinks={[
        {
          href: "/blog/average-car-accident-settlement-2026",
          anchor: "average car accident settlement amounts in 2026",
        },
        {
          href: "/tools/car-accident-settlement-calculator",
          anchor: "car accident settlement calculator: what is the claim worth?",
        },
        {
          href: "/blog/insurance-company-lowball-settlement-offer-2026",
          anchor: "the insurance company's lowball settlement offer playbook",
        },
        {
          href: "/blog/rear-end-accident-settlement-amounts-2026",
          anchor: "rear-end accident settlement amounts",
        },
      ]}
      relatedSlugs={[
        "car-accident-settlement-calculator",
        "car-accident-settlement-loan-calculator",
        "attorney-fee-calculator",
      ]}
    />
  );
}
