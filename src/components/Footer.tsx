import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.brand}>PC Internet Cable</p>
          <p className={styles.copy}>
            {site.name} is operated by {site.organization}, an independent reseller that helps
            households and businesses compare internet, TV, and bundle plans from leading providers.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/#services">Services</Link>
            </li>
            <li>
              <Link href="/#how-it-works">How It Works</Link>
            </li>
            <li>
              <Link href="/xfinity-internet">Xfinity Internet</Link>
            </li>
            <li>
              <Link href="/spectrum-internet">Spectrum Internet®</Link>
            </li>
            <li>
              <Link href="/live-agent">Live Agent</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Policies</h3>
          <ul>
            <li>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-conditions">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link href="/refund-policy">Billing &amp; Refund Policy</Link>
            </li>
            <li>
              <Link href="/disclaimer">Disclaimer</Link>
            </li>
            <li>
              <Link href="/cookie-policy">Cookie Policy</Link>
            </li>
            <li>
              <Link href="/reseller-disclosure">Reseller Disclosure</Link>
            </li>
            <li>
              <Link href="/fees-disclosures">Fees &amp; Disclosures</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul>
            <li>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>{site.address.line1}</li>
            <li>{site.address.line2}</li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {new Date().getFullYear()} {site.organization}. All rights reserved.
        </p>
        <p>
          We do not own, operate, or provide telecommunications, internet, or TV services. All
          services are fulfilled and billed by licensed third-party providers.
        </p>
      </div>
    </footer>
  );
}
