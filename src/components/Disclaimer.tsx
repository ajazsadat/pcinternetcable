import { site } from "@/lib/site";
import styles from "./Disclaimer.module.css";

export default function Disclaimer() {
  return (
    <section id="disclaimer" className={`disclaimer ${styles.wrap}`} aria-label="Disclaimer">
      <div className="container">
        <h3>Disclaimer:</h3>
        <p>
          {site.name} is operated by {site.organization}, an independent marketing company that
          helps consumers explore internet, TV, and wireless service options. We do not own,
          operate, or provide telecommunications, internet, or TV services. All services advertised
          here are provided, installed, billed, and supported by licensed third-party providers, not
          by {site.organization}. Our role is limited to marketing and helping consumers identify
          available options.
        </p>
      </div>
    </section>
  );
}
