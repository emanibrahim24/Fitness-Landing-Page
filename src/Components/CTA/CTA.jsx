import GlassCard from "../UI/GlassCard";
import styles from "./CTA.module.css";

const TICKER_ITEMS = [
  "FREE 14-DAY TRIAL", "NO CREDIT CARD", "CANCEL ANYTIME", "JOIN 124K+ MEMBERS",
  "FREE 14-DAY TRIAL", "NO CREDIT CARD", "CANCEL ANYTIME", "JOIN 124K+ MEMBERS",
];

const TRUST_BADGES = ["🔒 256-bit Secure", "✓ Cancel Anytime", "📱 iOS & Android"];

export default function CTA({ dark }) {
  return (
    <section
      className={`${styles.section} cta-section`}
      style={{ background: dark ? "var(--color-bg)" : "#f3eeff" }}
    >
      {/* Glow backdrop */}
      <div className={styles.glow} />

      <div className={styles.inner}>
        <GlassCard style={{ padding: "72px 80px" }} className="cta-card">

          {/* Ticker */}
          <div className={styles.tickerWrap}>
            <div className={styles.ticker}>
              {TICKER_ITEMS.map((t, i) => (
                <span key={i}>{t} ◆</span>
              ))}
            </div>
          </div>

          <span className="section-eyebrow">START TODAY — IT'S FREE</span>

          <h2
            className={`${styles.title} cta-title`}
            style={{ color: dark ? "var(--color-white)" : "#1e0a3c" }}
          >
            Your Best Self{" "}
            <span className="gradient-text">Starts Now</span>
          </h2>

          <p
            className={styles.sub}
            style={{ color: dark ? "var(--color-muted)" : "#7c5fa8" }}
          >
            Join thousands of athletes who upgraded their lives with AURAFIT.
            14 days free — no commitment.
          </p>

          {/* Buttons */}
          <div className={`${styles.buttons} cta-buttons`}>
            <button className={styles.btnPrimary}>BEGIN FREE TRIAL</button>
            <button
              className={styles.btnGhost}
              style={{ color: dark ? "var(--color-white)" : "#1e0a3c" }}
            >
              VIEW PRICING
            </button>
          </div>

          {/* Trust badges */}
          <div className={styles.trust}>
            {TRUST_BADGES.map((b) => (
              <span
                key={b}
                className={styles.badge}
                style={{ color: dark ? "var(--color-muted)" : "#7c5fa8" }}
              >
                {b}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
