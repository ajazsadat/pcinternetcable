import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./ProviderPage.module.css";

export type Plan = {
  name: string;
  price: string;
  priceNote: string;
  summary?: string;
  badge?: string;
  points: string[];
};

export type PlanSection = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  plans: Plan[];
};

export type ServiceItem = {
  title: string;
  body?: string;
  points?: string[];
};

export type Faq = {
  q: string;
  a: string;
};

export type ReviewSection = {
  title: string;
  summary: string;
  highlights?: { label: string; value: string; note: string }[];
  pros?: string[];
  cons?: string[];
};

type Props = {
  theme?: "dark" | "blue";
  providerName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroStartingPrice: string;
  heroText: string;
  heroHighlight: string;
  heroNote: string;
  sections: PlanSection[];
  reviewSection?: ReviewSection;
  services?: {
    title: string;
    intro: string;
    items: ServiceItem[];
  };
  faqs: Faq[];
  disclaimers: string[];
};

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
    </svg>
  );
}

export default function ProviderPage({
  theme = "dark",
  providerName,
  heroTitle,
  heroSubtitle,
  heroStartingPrice,
  heroText,
  heroHighlight,
  heroNote,
  sections,
  reviewSection,
  services,
  faqs,
  disclaimers,
}: Props) {
  return (
    <div className={`${styles.page} ${theme === "blue" ? styles.blueTheme : ""}`}>
      {/* Mobile / Top Provider Deals Strip */}
      <div className={styles.dealsBar}>
        <div className={`container ${styles.dealsBarInner}`}>
          <span className={styles.dealsLabel}>Call For {providerName} Deals</span>
          <a className={styles.dealsPhone} href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Black Hero Card (matches cableinternettvprovider.com mobile view) */}
      <section className={styles.heroWrap}>
        <div className="container">
          <div className={styles.heroCard}>
            <div className={styles.heroInner}>
              <h1>{heroTitle}</h1>
              <p className={styles.heroSubtitle}>{heroSubtitle}</p>
              <p className={styles.heroPrice}>
                Starting At <br className={styles.mobileBreak} />
                {heroStartingPrice}
              </p>

              <a className={styles.heroBtn} href={`tel:${site.phoneTel}`}>
                <PhoneIcon className={styles.btnIcon} />
                <span>{site.phoneDisplay}</span>
              </a>

              <p className={styles.heroLead}>{heroText}</p>
              <p className={styles.heroHighlight}>{heroHighlight}</p>
              <p className={styles.heroNote}>{heroNote}</p>
            </div>
          </div>
        </div>
      </section>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{section.eyebrow}</p>
              <h2>{section.title}</h2>
              <p>{section.intro}</p>
            </div>

            <div className={styles.planGrid}>
              {section.plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`${styles.planCard} ${plan.badge ? styles.planFeatured : ""}`}
                >
                  {plan.badge ? <span className={styles.badge}>{plan.badge}</span> : null}
                  <h3>{plan.name}</h3>
                  {plan.summary ? <p className={styles.summary}>{plan.summary}</p> : null}
                  <p className={styles.price}>
                    <span>${plan.price}</span>
                    <small>/mo.*</small>
                  </p>
                  <p className={styles.priceNote}>{plan.priceNote}</p>
                  <ul>
                    {plan.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <a className={styles.planCta} href={`tel:${site.phoneTel}`}>
                    <PhoneIcon className={styles.btnIconSmall} />
                    <span>{site.phoneDisplay}</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {reviewSection ? (
        <section className={`section ${styles.reviewSection}`}>
          <div className="container">
            <div className="section-head">
              <p className={`eyebrow ${styles.reviewEyebrow}`}>Independent Overview &amp; Review</p>
              <h2>{reviewSection.title}</h2>
              <p>{reviewSection.summary}</p>
            </div>

            {reviewSection.highlights ? (
              <div className={styles.highlightGrid}>
                {reviewSection.highlights.map((h) => (
                  <div key={h.label} className={styles.highlightCard}>
                    <span className={styles.highlightLabel}>{h.label}</span>
                    <strong className={styles.highlightValue}>{h.value}</strong>
                    <p>{h.note}</p>
                  </div>
                ))}
              </div>
            ) : null}

            {reviewSection.pros || reviewSection.cons ? (
              <div className={styles.prosConsGrid}>
                {reviewSection.pros ? (
                  <div className={styles.prosConsCard}>
                    <h3>What Stands Out</h3>
                    <ul>
                      {reviewSection.pros.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {reviewSection.cons ? (
                  <div className={styles.prosConsCard}>
                    <h3>Things to Keep in Mind</h3>
                    <ul>
                      {reviewSection.cons.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {services ? (
        <section className={`section ${styles.services}`}>
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Services</p>
              <h2>{services.title}</h2>
              <p>{services.intro}</p>
            </div>
            <div className={styles.serviceGrid}>
              {services.items.map((item) => (
                <article key={item.title} className={styles.serviceCard}>
                  <h3>{item.title}</h3>
                  {item.body ? <p>{item.body}</p> : null}
                  {item.points ? (
                    <ul>
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">FAQs</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details key={faq.q} className={styles.faq}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={styles.ctaBand}>
            <div>
              <h2>Ready to find the right plan?</h2>
              <p>
                Call us to check availability at your address, or send us your details and we will
                follow up.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a className={styles.heroBtn} href={`tel:${site.phoneTel}`}>
                <PhoneIcon className={styles.btnIcon} />
                <span>{site.phoneDisplay}</span>
              </a>
              <Link className="btn btn-secondary" href="/contact">
                Contact Form
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.disclosures}`} aria-label="Important information">
        <div className="container">
          <h2>Important information</h2>
          {disclaimers.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom CTA */}
      <div className={styles.stickyWrap}>
        <a className={styles.stickyCta} href={`tel:${site.phoneTel}`}>
          <div className={styles.stickyTitle}>
            <PhoneIcon className={styles.btnIconSmall} />
            <span>Talk to a Live Agent Today</span>
          </div>
          <div className={styles.stickyMeta}>
            <span className={styles.greenDot}>&bull;</span>
            {providerName} packages in your area &middot; {site.phoneDisplay}
          </div>
        </a>
      </div>
    </div>
  );
}
