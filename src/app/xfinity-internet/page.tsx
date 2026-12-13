import type { Metadata } from "next";
import ProviderPage from "@/components/ProviderPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Xfinity Internet Plans",
  description: `Explore Xfinity Internet, TV, and bundle plans with ${site.name}. Call ${site.phoneDisplay} to check availability at your address.`,
};

const tvIncludes = [
  "X1 TV Box; 4K X1 available",
  "On-the-go streaming with the Xfinity Stream App",
];

export default function XfinityInternetPage() {
  return (
    <ProviderPage
      providerName="Xfinity"
      heroTitle="Xfinity Internet Plans: Compare Price & Exclusive Deals"
      heroSubtitle="Xfinity 1 Gig Internet"
      heroStartingPrice="$50 /Mo."
      heroText="Lock in your internet bill for 5 years with fast, reliable, and flexible Xfinity Internet plans."
      heroHighlight="Gig-Speed Internet. Powerful WiFi Coverage. Data & Equipment Included."
      heroNote={`${site.name} is operated by ${site.organization}, an independent marketing company. Prices and availability are based on publicly available Xfinity information and vary by address.`}
      sections={[
        {
          id: "xfinity-internet",
          eyebrow: "Home internet",
          title: "Xfinity Home Internet Plans",
          intro:
            "Simple, straightforward pricing with WiFi gateway options. Availability and promotional terms vary by address.",
          plans: [
            {
              name: "1 Gig",
              price: "50",
              priceNote: "For 5 years",
              summary: "Ideal for unlimited activity: large downloads, 4K streaming, and more.",
              badge: "Recommended",
              points: [
                "Xfinity WiFi Gateway",
                "One Xfinity Mobile Select line for 1 year",
                "Peacock Premium for 2 years",
              ],
            },
            {
              name: "500 Mbps",
              price: "45",
              priceNote: "For 5 years",
              summary: "Best for 12–15 devices: 4K and HD streaming, work from home, and more.",
              points: [
                "Xfinity WiFi Gateway with unlimited data",
                "One Xfinity Mobile Select line for 1 year",
                "Advanced security with parental controls",
              ],
            },
            {
              name: "300 Mbps",
              price: "40",
              priceNote: "For 5 years",
              summary: "Ideal for 6–8 devices: live streaming, remote learning, and more.",
              points: [
                "Xfinity WiFi Gateway with unlimited data",
                "One Xfinity Mobile Select line for 1 year",
                "Advanced security with parental controls",
              ],
            },
          ],
        },
        {
          id: "xfinity-tv",
          eyebrow: "TV packages",
          title: "Top Selling Xfinity TV Packages",
          intro: "Choose the channel lineup and DVR storage that fits your household.",
          plans: [
            {
              name: "Xfinity TV Core",
              price: "55",
              priceNote: "Monthly rate",
              summary: "10+ Channels · Best for casual viewing and locals",
              points: [...tvIncludes, "Cloud DVR – 150 hours"],
            },
            {
              name: "Xfinity TV Plus",
              price: "95",
              priceNote: "Monthly rate",
              summary: "125+ Channels · Standard viewing and popular lineup",
              badge: "Trending",
              points: [...tvIncludes, "Cloud DVR – 300 hours"],
            },
            {
              name: "Xfinity TV Premium",
              price: "125",
              priceNote: "Monthly rate",
              summary: "185+ Channels · Whole-home entertainment",
              points: [...tvIncludes, "Cloud DVR – 300 hours"],
            },
          ],
        },
        {
          id: "xfinity-bundles",
          eyebrow: "Bundles",
          title: "Xfinity Internet + TV Bundles",
          intro: "Combine internet and TV on one monthly bill.",
          plans: [
            {
              name: "300 Mbps + Sports & News TV",
              price: "115",
              priceNote: "For 5 years",
              summary: "50+ Channels · Casual internet use and entertainment",
              points: [
                "Xfinity WiFi Gateway with unlimited data",
                "One Xfinity Mobile Select line for 1 year",
                "X1 TV Box; 4K X1 available",
              ],
            },
            {
              name: "500 Mbps + TV Core",
              price: "85",
              priceNote: "For 5 years",
              summary: "10+ Channels · Standard internet use and entertainment",
              points: [
                "Xfinity WiFi Gateway with unlimited data",
                "One Xfinity Mobile Select line for 1 year",
                "X1 TV Box; 4K X1 available",
              ],
            },
            {
              name: "1 Gig + TV Plus",
              price: "125",
              priceNote: "For 5 years",
              summary: "125+ Channels · Whole-home internet and entertainment",
              badge: "Trending",
              points: [
                "Xfinity WiFi Gateway",
                "One Xfinity Mobile Select line for 1 year",
                "X1 TV Box; 4K X1 available",
                "Peacock Premium for 2 years",
              ],
            },
          ],
        },
      ]}
      faqs={[
        {
          q: `Is ${site.name} part of Xfinity?`,
          a: `No. ${site.name} is operated by ${site.organization}, an independent marketing company. We are not owned, operated, or controlled by Xfinity or Comcast. Xfinity handles plan details, installation, billing, and account support.`,
        },
        {
          q: "How do I check Xfinity availability?",
          a: `Availability and promotional pricing vary by address. Call ${site.phoneDisplay} or send us your ZIP code through our contact form, and we will check which Xfinity plans may be available for you.`,
        },
        {
          q: "Are taxes, equipment, and installation fees included?",
          a: "Listed prices typically exclude taxes, fees, and installation charges. Equipment inclusions vary by plan. Xfinity confirms final pricing at signup.",
        },
        {
          q: "Can I bundle Xfinity Internet with TV or mobile?",
          a: "Yes. Eligible addresses can combine Xfinity Internet with X1 TV packages and Xfinity Mobile lines. Bundle options depend on availability at your address.",
        },
      ]}
      disclaimers={[
        `${site.name} is operated by ${site.organization}, an independent marketing company. We are not owned, operated, or controlled by Xfinity or Comcast. All billing, installation, and account support are handled directly by Xfinity.`,
        "Pricing is shown per month and is based on publicly available Xfinity information. Promotional pricing may require AutoPay, eligible services, and the listed term. Availability, speeds, and included equipment vary by address and are subject to change. Taxes, fees, and installation charges may apply. Speeds shown are maximum wired download speeds and are not guaranteed.",
        "Xfinity, Comcast, and related marks are trademarks of their respective owners and are used for identification only.",
      ]}
    />
  );
}
