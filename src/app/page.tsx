import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import styles from "./page.module.css";

const services = [
  {
    title: "Home Internet",
    body: "Steady, reliable internet for everyday streaming, browsing, and working from home. We’ll match you with a provider that fits.",
  },
  {
    title: "Wireless Internet",
    body: "No cable line? No problem. Compare wireless plans built for homes outside traditional coverage areas.",
  },
  {
    title: "Business Internet",
    body: "Keep your office, storefront, or team connected with plans sized for real business needs.",
  },
  {
    title: "Fiber Internet",
    body: "Need serious bandwidth? Compare fiber speeds built for multiple devices, streaming, and heavy usage.",
  },
  {
    title: "TV Bundles",
    body: "Skip the extra bill. Bundle internet and TV together and simplify your monthly statement.",
  },
  {
    title: "Home Phone Service",
    body: "Add dependable phone service alongside your internet — one call to set it all up.",
  },
];

const trustPoints = [
  "No Hidden Fees",
  "Unbiased Comparisons",
  "Fast, Friendly Support",
  "Nationwide Availability",
];

const faqs = [
  {
    q: "What happens after I submit the form?",
    a: "We review your details and connect you with information on plans available for your address and selected service — real options based on what’s offered near you.",
  },
  {
    q: "Are you an internet provider?",
    a: `No. ${site.name} is operated by ${site.organization}, an independent reseller. We are not affiliated with any specific provider — your chosen provider handles installation, billing, and support.`,
  },
  {
    q: "Can I request more than one service?",
    a: "Yes. If you’re interested in more than one service — like internet and TV — just note it in your message and we’ll include it in your request.",
  },
  {
    q: "Is the ZIP code required?",
    a: "Yes. Your ZIP code helps us confirm which plans and providers are actually available at your address.",
  },
  {
    q: "Can I opt out after submitting?",
    a: "Yes. You can opt out of calls, texts, or emails at any time by replying STOP or contacting us directly — opting out won’t affect any existing service with a provider.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-label="Hero">
        <div className={styles.heroMedia}>
          <Image
            src="/images/hero-fiber.jpg"
            alt="Fiber optic network cables glowing with light"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={`${styles.heroCopy} reveal`}>
            <h1 className={styles.brandLockup}>PC Internet Cable</h1>
            <p className={styles.heroHeadline}>Smarter Internet Deals Start Right Here</p>
            <p>
              We help you compare internet, TV, and bundle plans from leading providers in your area
              — so you get the right plan without the runaround.
            </p>
            <p className={styles.heroNote}>
              {site.name} is operated by {site.organization}, an independent reseller.
            </p>
            <div className={`${styles.ctaGroup} reveal reveal-delay-1`}>
              <a className="btn btn-primary" href={`tel:${site.phoneTel}`}>
                Call {site.phoneDisplay}
              </a>
              <a className="btn btn-secondary" href="#request-quote">
                Get A Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.offer}`} id="services">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Latest service</p>
            <h2>Find the Right Plan, Faster</h2>
          </div>
          <div className={styles.offerGrid}>
            {services.map((item) => (
              <article key={item.title} className={styles.offerItem}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.who}`} id="about">
        <div className={`container ${styles.whoInner}`}>
          <div className={styles.whoCopy}>
            <p className="eyebrow">About us</p>
            <h2>We’re Making Internet Shopping Simple</h2>
            <p>
              {site.name} is operated by {site.organization}, an independent reseller. We help
              households and businesses compare internet, TV, and bundle plans from leading
              providers — so you can find the right fit without the runaround.
            </p>
            <p>
              We don’t own or operate any network; your chosen provider handles installation,
              billing, and support.
            </p>
            <ul className={styles.trustList}>
              {trustPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link className="btn btn-outline" href="/about">
              Learn more about us
            </Link>
          </div>
          <div className={styles.whoVisual}>
            <Image
              src="/images/about-network.jpg"
              alt="Abstract network and data visualization"
              width={720}
              height={480}
            />
          </div>
        </div>
      </section>

      <section className={`section ${styles.cta}`}>
        <div className="container">
          <div className={styles.ctaBand}>
            <div>
              <h2>Ready to Compare Your Options?</h2>
              <p>
                Call us today and we’ll walk you through what’s available in your area — no
                obligation, no pressure.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a className="btn btn-primary" href={`tel:${site.phoneTel}`}>
                Call {site.phoneDisplay}
              </a>
              <a className="btn btn-secondary" href="#request-quote">
                Get A Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.steps}`} id="how-it-works">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Work process</p>
            <h2>Our Working Process</h2>
          </div>
          <div className={styles.stepsGrid}>
            {[
              ["01", "Call Us", "Speak with our team about internet and TV options available in your area."],
              [
                "02",
                "Check Availability",
                "We confirm what’s offered at your address while you’re on the call.",
              ],
              [
                "03",
                "Connect & Save",
                "We connect you directly with the provider that fits your needs best.",
              ],
            ].map(([num, title, body]) => (
              <article key={num} className={styles.step}>
                <span className={styles.stepNumber}>{num}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.quote}`} id="request-quote">
        <div className={`container ${styles.quoteInner}`}>
          <div className={styles.quoteCopy}>
            <p className="eyebrow">Get a quote</p>
            <h2>Get A Quote</h2>
            <p>
              Share a few details and we’ll follow up with options available near you. Prefer to
              talk now? Call {site.phoneDisplay} or visit our{" "}
              <Link href="/live-agent">live agent</Link> page.
            </p>
            <ul>
              <li>Free, no-obligation consultation</li>
              <li>Availability checked by address or ZIP</li>
              <li>Help comparing plans and promotions</li>
            </ul>
          </div>
          <div className={styles.quoteForm}>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className={`section ${styles.faq}`}>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">FAQs</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map((item) => (
              <article key={item.q} className={styles.faqItem}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
          <p className={styles.faqClose}>
            Call us and we’ll help you find the right plan — no pressure, no obligation.
          </p>
        </div>
      </section>
    </>
  );
}
