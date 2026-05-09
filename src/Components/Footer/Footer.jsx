import styles from "./Footer.module.css";

const FOOTER_LINKS = {
  Platform: ["Programs", "Coaches", "Nutrition", "Analytics", "Community"],
  Company:  ["About", "Careers", "Press", "Blog", "Contact"],
  Legal:    ["Privacy", "Terms", "Cookies", "Refunds"],
};

const SOCIALS = ["𝕏", "in", "ig", "yt"];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} footer-inner`}>

        {/* Top grid */}
        <div className={`${styles.topGrid} footer-top-grid`}>

          {/* Brand column */}
          <div className={styles.brand}>
            <div className={styles.brandRow}>
              <div className={styles.logoIcon}>⚡</div>
              <span className={styles.logoText}>
                AURA<span className={styles.logoAccent}>FIT</span>
              </span>
            </div>
            <p className={styles.brandDesc}>
              The most advanced AI fitness platform. Built for athletes who demand more.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map((s) => (
                <div key={s} className={styles.socialBtn}>{s}</div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([cat, items]) => (
            <div key={cat} className={styles.linkCol}>
              <h4 className={styles.colTitle}>{cat.toUpperCase()}</h4>
              {items.map((l) => (
                <a key={l} href="#" className={styles.link}>{l}</a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <span className={styles.copyright}>
            © 2025 AURAFIT. All rights reserved.
          </span>
          <div className={styles.status}>
            <span className={styles.statusDot} />
            <span className={styles.statusText}>ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
