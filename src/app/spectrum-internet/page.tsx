import type { Metadata } from "next";
import ProviderPage from "@/components/ProviderPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Spectrum Internet® Plans",
  description: `Explore Spectrum Internet® plans, Spectrum Fiber-Powered Internet®, and Spectrum services with ${site.name}. Call ${site.phoneDisplay} to find the best fit for you.`,
};

export default function SpectrumInternetPage() {
  return (
    <ProviderPage
      providerName="Spectrum"
      heroTitle="Spectrum Internet® Plans"
      heroSubtitle="Spectrum Fiber-Powered Internet®"
      heroStartingPrice="$30 /Mo."
      heroText="Fast and reliable Spectrum Fiber-Powered Internet® with no data caps, no contracts, and a free Internet modem."
      heroHighlight="No Data Caps. No Contracts. Free Internet Modem Included."
      heroNote={`${site.name} is an independent marketing company operated by ${site.organization}. We are not owned, operated, or controlled by Spectrum.`}
      sections={[
        {
          id: "spectrum-internet",
          eyebrow: "Internet plans",
          title: "Spectrum Internet Plans",
          intro:
            "Plan availability depends on your address. Pricing shown is the monthly rate for 1 year.",
          plans: [
            {
              name: "Spectrum Internet 100",
              price: "30",
              priceNote: "For 1 year",
              summary: "Up to 100 Mbps",
              points: [
                "Reliable speeds for a smooth online experience",
                "Location-based eligibility required for non-online channels; no restrictions with online orders",
              ],
            },
            {
              name: "Spectrum Internet 500",
              price: "40",
              priceNote: "For 1 year",
              summary: "Up to 500 Mbps",
              points: [
                "Powers seamless work and entertainment across multiple devices",
                "High-speed Internet with no data caps",
                "Save more when you bundle Internet with other Spectrum services",
              ],
            },
            {
              name: "Spectrum Internet 1 Gig",
              price: "60",
              priceNote: "For 1 year",
              summary: "Up to 1 Gig (1 Gbps)",
              points: [
                "Includes Advanced WiFi",
                "Fuels serious gaming, streaming, and working from home for the whole household",
                "Save more when you bundle Internet with other Spectrum services",
              ],
            },
          ],
        },
      ]}
      services={{
        title: "Spectrum Services at a Glance",
        intro:
          "Spectrum offers a variety of services to meet everyday household needs. Here are four key areas.",
        items: [
          {
            title: "Spectrum Fiber-Powered Internet®",
            body: "The Spectrum network combines fiber technology with an advanced HFC infrastructure to deliver fast, consistent performance. Spectrum Internet® is powered by fiber and connected to the premises by coaxial lines.",
            points: [
              "Fast and reliable speeds",
              "No data caps",
              "No contracts. No hassles. No risks.",
              "Free Internet modem",
            ],
          },
          {
            title: "Spectrum Stream TV®",
            body: "Spectrum Stream TV plans give you more because popular streaming apps are included with live TV in select plans at no additional charge.",
          },
          {
            title: "Spectrum Voice®",
            points: [
              "Home Phone with unlimited calling in the U.S., Canada, Mexico, Puerto Rico, and more",
              "No added fees or dropped calls",
              "Includes Voicemail",
              "Up to 28 popular features like Block Unwanted Callers",
            ],
          },
          {
            title: "Spectrum Mobile®",
            body: "Included with Spectrum Internet.",
            points: [
              "Includes free Unlimited Mobile Service for 1 year",
              "Bundle two or more lines and save",
              "With Spectrum Mobile, there are no extra fees, no taxes, and no contracts",
              "Spectrum Internet required",
            ],
          },
        ],
      }}
      faqs={[
        {
          q: "Who provides Spectrum service?",
          a: `Spectrum provides all Spectrum Internet, TV, Voice, and Mobile service. ${site.name} does not provide Spectrum service, installation, billing, or account support. Those are handled directly by Spectrum.`,
        },
        {
          q: "How do I check Spectrum availability?",
          a: `Plan availability depends on your address. Call ${site.phoneDisplay} or send us your ZIP code through our contact form, and we will check what is available for your home.`,
        },
        {
          q: "Are there contracts or data caps?",
          a: "Spectrum Internet plans on this page are listed with no data caps and no contracts. Confirm current terms with Spectrum before you enroll.",
        },
        {
          q: "Is a modem included?",
          a: "Spectrum Internet plans include a free Internet modem, subject to plan terms.",
        },
        {
          q: "Are the prices final?",
          a: "Prices shown are monthly rates for the listed term. Prices may vary by ZIP code and are subject to change. Taxes, fees, and other charges may apply. Spectrum confirms final pricing at signup.",
        },
      ]}
      disclaimers={[
        `${site.name} is an independent marketing company operated by ${site.organization}. We are not owned, operated, or controlled by Spectrum, and we do not provide Spectrum customer service or manage Spectrum accounts. All service, installation, billing, and support are handled directly by Spectrum.`,
        "Pricing, availability, and included services vary by location and are subject to change. Prices shown are monthly rates for the listed term, and taxes, fees, and equipment charges may apply. Speeds shown are maximum download speeds and are not guaranteed; actual speeds vary by address, equipment, and network conditions.",
        "Spectrum, Spectrum Internet, Spectrum Stream TV, Spectrum Voice, Spectrum Mobile, and related marks are trademarks of their respective owners and are used for identification only.",
      ]}
    />
  );
}
