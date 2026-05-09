import GlassCard from "../UI/GlassCard";
import styles from "./Features.module.css";

const FEATURES = [
  {
    icon: "🧠",
    title: "AI-Powered Plans",
    desc: "Your training adapts in real-time using biometric data and recovery metrics. No two sessions are ever the same.",
    accent: "#7c3aed",
    tags: ["Smart Adaptation", "Recovery AI"],
  },
  {
    icon: "⚡",
    title: "Live Performance",
    desc: "Track muscle activation, power output, and VO₂ max in real-time. Data-driven decisions for elite results.",
    accent: "#d946ef",
    tags: ["Real-Time Metrics", "Power Analysis"],
  },
  {
    icon: "🌐",
    title: "Global Community",
    desc: "Train alongside 124K+ athletes. Join live challenges, compete on leaderboards, and earn exclusive rewards.",
    accent: "#a855f7",
    tags: ["Live Challenges", "Leaderboards"],
  },
];

export default function Features({ dark }) {
  return (
    <section
      className={`${styles.section} features-section`}
      style={{ background: dark ? "var(--color-bg-sec)" : "#f9f5ff" }}
    >
      <div className="grid-overlay" />

      <div className={`${styles.inner} section-inner`}>
        {/* Header */}
        <div className={styles.header}>
          <span className="section-eyebrow">WHY AURAFIT</span>
          <h2
            className={`${styles.title} section-title`}
            style={{ color: dark ? "var(--color-white)" : "#1e0a3c" }}
          >
            Engineered for{" "}
            <span className="gradient-text">Champions</span>
          </h2>
          <p
            className="section-subtitle"
            style={{ color: dark ? "var(--color-muted)" : "#7c5fa8" }}
          >
            Three pillars that separate AURAFIT from everything else on the market.
          </p>
        </div>

        {/* Cards */}
        <div className={`${styles.grid} features-grid`}>
          {FEATURES.map((f) => (
            <GlassCard key={f.title} style={{ padding: "40px 36px" }}>
              {/* Accent bar */}
              <div
                className={styles.accentBar}
                style={{ background: `linear-gradient(90deg, ${f.accent}, transparent)` }}
              />

              {/* Icon */}
              <div
                className={styles.icon}
                style={{
                  background: `${f.accent}22`,
                  border: `1px solid ${f.accent}44`,
                }}
              >
                {f.icon}
              </div>

              {/* Text */}
              <h3
                className={styles.cardTitle}
                style={{ color: dark ? "var(--color-white)" : "#1e0a3c" }}
              >
                {f.title}
              </h3>
              <p
                className={styles.cardDesc}
                style={{ color: dark ? "var(--color-muted)" : "#7c5fa8" }}
              >
                {f.desc}
              </p>

              {/* Tags */}
              <div className={styles.tags}>
                {f.tags.map((t) => (
                  <span
                    key={t}
                    className={styles.tag}
                    style={{
                      background: `${f.accent}18`,
                      color: f.accent,
                      border: `1px solid ${f.accent}33`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
