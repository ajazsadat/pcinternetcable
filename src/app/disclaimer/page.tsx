import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Disclaimer for ${site.name}, operated by ${site.organization}.`,
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Disclaimer"
        description={`${site.name} is operated by ${site.organization}, an independent reseller. This is not the official website of any internet, TV, or wireless service provider.`}
      />

      <section className="section">
        <div className="container prose">
          <h2>We Don&apos;t Provide the Service</h2>
          <p>
            {site.organization} does not own, operate, or maintain any network infrastructure, and
            we are not a licensed service provider. We simply help you compare and connect with home
            internet, fiber, wireless, and TV bundle options.
          </p>
          <p>
            All services are provided, installed, and billed directly by licensed third-party
            providers.
          </p>

          <h2>About Provider Logos</h2>
          <p>
            Any provider logos, trademarks, or brand names shown on this site belong to their
            respective owners and are used only to identify the plans we help you compare. Showing
            them does not mean {site.organization} owns or operates those services.
          </p>

          <h2>Pricing &amp; Availability</h2>
          <p>
            Pricing, speeds, and plan details come from the providers themselves and can change at
            any time. Availability depends on your location. Final pricing and plan details are
            always confirmed directly with your chosen provider before you sign up.
          </p>

          <h2>No Guarantees</h2>
          <p>
            Everything on this site is provided for general information only. We do our best to keep
            it accurate but cannot guarantee it is complete or error-free. Using this site is at
            your own risk.
          </p>

          <h2>Where Responsibility Sits</h2>
          <p>
            {site.organization} is not responsible for service interruptions, billing issues, or
            installation delays. Those are handled by the provider you choose.
          </p>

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
