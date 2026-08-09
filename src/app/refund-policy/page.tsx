import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Billing and Refund Policy",
  description: `Billing and refund policy for ${site.name}, operated by ${site.organization}.`,
};

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Billing and Refund Policy"
        description={`${site.name} is operated by ${site.organization}, an independent reseller. We do not provide, install, or bill for any services.`}
      />

      <section className="section">
        <div className="container prose">
          <h2>How Billing Works</h2>
          <p>
            {site.name} is operated by {site.organization}, an independent reseller. We do not
            provide, install, or bill for any services. All billing is handled directly by the
            provider you choose.
          </p>

          <h2>Refunds &amp; Billing Questions</h2>
          <p>
            Since your provider handles all billing, any refund requests, billing questions, or
            cancellations need to go directly to them. We do not have access to your billing account
            and cannot process refunds on a provider&apos;s behalf.
          </p>

          <h2>We&apos;re Happy to Help Point You in the Right Direction</h2>
          <p>
            If you are not sure who to contact at your provider, reach out and we will help.
          </p>
          <ul>
            <li>
              Email: <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              Phone: <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </li>
          </ul>

          <h2>Updates</h2>
          <p>We may update this policy from time to time, and we will post any changes here.</p>

          <h2>Contact Us</h2>
          <p>
            {site.organization}
            <br />
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            Email: <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            Phone: <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          </p>
        </div>
      </section>
    </>
  );
}
