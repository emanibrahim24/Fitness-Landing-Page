import { useState, useEffect } from "react";
import AthleteImage from "./AthleteImage";
import Counter from "./Counter";
import GlassCard from "../UI/GlassCard";
import styles from "./Hero.module.css";

const STATS = [
  { label: "Active Members",  val: 124000,   suffix: "+" },
  { label: "Calories Burned", val: 98000000, suffix: "+" },
  { label: "Workouts Done",   val: 3200000,  suffix: "+" },
  { label: "Expert Coaches",  val: 480,      suffix: "+" },
];

const METRICS = [
  { icon: "🔥", label: "Calories",   val: "842 kcal", color: "#f97316", pos: { top: "-5%",  left: "-15%" } },
  { icon: "💜", label: "Heart Rate", val: "142 bpm",  color: "#a855f7", pos: { top: "28%",  left: "78%"  } },
  { icon: "⚡", label: "Power",      val: "98%",      color: "#facc15", pos: { top: "55%",  left: "-18%" } },
];

const SOCIAL_AVATARS = [
  { initial: "A", color: "#a855f7" },
  { initial: "K", color: "#7c3aed" },
  { initial: "S", color: "#d946ef" },
  { initial: "M", color: "#6d28d9" },
];

export default function Hero({ dark }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className={styles.hero}
      style={{ background: dark ? "var(--color-bg)" : "#f3eeff" }}
    >
      {/* ── Background blobs ── */}
      <div className={`${styles.blob} ${styles.blobTop}`} />
      <div className={`${styles.blob} ${styles.blobRight}`} />
      <div className={`${styles.blob} ${styles.blobBottom}`} />
      {dark && <div className="scanlines" />}

      {/* ── Main grid ── */}
      <div className={`${styles.grid} hero-grid`}>

        {/* LEFT column */}
        <div className={styles.left}>

          {/* Badge */}
          <div
            className={styles.badge}
            style={{
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeUp 0.6s ease 0.1s both" : "none",
            }}
          >
            <span className={styles.badgeDot} />
            <span className={styles.badgeText}>#1 PREMIUM FITNESS PLATFORM</span>
          </div>

          {/* Headline */}
          <h1
            className={`${styles.headline} hero-headline`}
            style={{
              color: dark ? "var(--color-white)" : "#1e0a3c",
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeUp 0.7s ease 0.2s both" : "none",
            }}
          >
            Transform<br />
            Your Body,<br />
            <span className="gradient-text">Elevate</span>{" "}
            Your<br />
            Mind.
          </h1>

          {/* Subheading */}
          <p
            className={styles.sub}
            style={{
              color: dark ? "var(--color-muted)" : "#7c5fa8",
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeUp 0.8s ease 0.35s both" : "none",
            }}
          >
            Unlock your peak performance with AI-powered training, expert nutrition
            guidance, and a community that pushes you beyond limits.
          </p>

          {/* CTA Buttons */}
          <div
            className={`${styles.buttons} hero-buttons`}
            style={{
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeUp 0.8s ease 0.5s both" : "none",
            }}
          >
            <button className={styles.btnPrimary}>START TRAINING</button>
            <button
              className={styles.btnGhost}
              style={{
                color: dark ? "var(--color-white)" : "#1e0a3c",
                borderColor: dark ? "rgba(168,85,247,0.45)" : "rgba(124,58,237,0.35)",
              }}
            >
              <span className={styles.playIcon}>▶</span>
              WATCH DEMO
            </button>
          </div>

          {/* Social proof */}
          <div
            className={`${styles.socialProof} hero-social-proof`}
            style={{
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeUp 0.8s ease 0.65s both" : "none",
            }}
          >
            <div className={styles.avatars}>
              {SOCIAL_AVATARS.map(({ initial, color }, i) => (
                <div
                  key={i}
                  className={styles.avatar}
                  style={{
                    background: `linear-gradient(135deg, ${color}, #1e0a3c)`,
                    border: `2px solid ${dark ? "var(--color-bg)" : "#f3eeff"}`,
                    marginLeft: i ? -10 : 0,
                  }}
                >
                  {initial}
                </div>
              ))}
            </div>
            <div>
              <div className={styles.rating} style={{ color: dark ? "var(--color-white)" : "#1e0a3c" }}>
                ★★★★★{" "}
                <span style={{ color: "var(--color-violet-bright)" }}>4.9/5</span>
              </div>
              <div className={styles.ratingLabel} style={{ color: dark ? "var(--color-muted)" : "#7c5fa8" }}>
                124,000+ members trust AURAFIT
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT column – visuals */}
        <div className={styles.right}>
          {/* Decorative rings */}
          <div className={`${styles.ring} ${styles.ringOuter} anim-rotate`}>
            <div className={styles.ringDot} />
          </div>
          <div className={`${styles.ring} ${styles.ringInner} anim-rotate-rev`} />

          {/* Athlete photo */}
          <div className="anim-float-y" style={{ zIndex: 2, width: "100%", maxWidth: 340 }}>
            <AthleteImage />
          </div>

          {/* Floating metric cards */}
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={styles.floatingCard}
              style={{
                ...m.pos,
                animation: `floatY ${3.5 + i * 0.8}s ease-in-out ${i * 0.6}s infinite`,
              }}
            >
              <GlassCard style={{ padding: "12px 18px", minWidth: 130 }}>
                <div className={styles.metricRow}>
                  <div
                    className={styles.metricIcon}
                    style={{ background: `${m.color}22` }}
                  >
                    {m.icon}
                  </div>
                  <div>
                    <div className={styles.metricLabel}>{m.label}</div>
                    <div className={styles.metricVal} style={{ color: m.color }}>
                      {m.val}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}

          {/* Weekly goal ring card */}
          <div
            className={styles.goalCard}
            style={{ animation: "floatX 4s ease-in-out infinite" }}
          >
            <GlassCard style={{ padding: "16px 20px" }}>
              <div className={styles.goalEyebrow}>WEEKLY GOAL</div>
              <div className={styles.goalRow}>
                <svg width="52" height="52" viewBox="0 0 52 52">
                  <circle cx="26" cy="26" r="21" fill="none"
                    stroke="rgba(124,58,237,0.2)" strokeWidth="4" />
                  <circle cx="26" cy="26" r="21" fill="none"
                    stroke="url(#rg)" strokeWidth="4"
                    strokeDasharray="132" strokeDashoffset="35"
                    strokeLinecap="round" transform="rotate(-90 26 26)" />
                  <defs>
                    <linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#d946ef" />
                    </linearGradient>
                  </defs>
                  <text x="26" y="31" textAnchor="middle" fill="#a855f7"
                    style={{ fontFamily: "var(--font-display)", fontSize: 14 }}>
                    73%
                  </text>
                </svg>
                <div>
                  <div className={styles.goalVal} style={{ color: dark ? "var(--color-white)" : "#1e0a3c" }}>
                    5 of 7
                  </div>
                  <div className={styles.goalSub}>days complete</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div
        className={`${styles.statsBar} hero-stats-bar`}
        style={{
          borderTop: `1px solid ${dark ? "rgba(124,58,237,0.18)" : "rgba(124,58,237,0.1)"}`,
          opacity: visible ? 1 : 0,
          animation: visible ? "fadeUp 1s ease 0.8s both" : "none",
        }}
      >
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={styles.statCell}
            style={{
              borderRight: i < 3
                ? `1px solid ${dark ? "rgba(124,58,237,0.15)" : "rgba(124,58,237,0.1)"}`
                : "none",
            }}
          >
            <div className={styles.statValue}>
              <Counter target={s.val} suffix={s.suffix} />
            </div>
            <div className={styles.statLabel} style={{ color: dark ? "var(--color-muted)" : "#7c5fa8" }}>
              {s.label.toUpperCase()}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
