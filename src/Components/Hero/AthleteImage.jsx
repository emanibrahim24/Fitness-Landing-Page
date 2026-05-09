import { useState } from "react";
import styles from "./AthleteImage.module.css";

const BRACKETS = [
  { top: -6, left: -6,   borderTop: "2px solid #a855f7", borderLeft:   "2px solid #a855f7"  },
  { top: -6, right: -6,  borderTop: "2px solid #d946ef", borderRight:  "2px solid #d946ef"  },
  { bottom: -6, left: -6,  borderBottom: "2px solid #a855f7", borderLeft:  "2px solid #a855f7" },
  { bottom: -6, right: -6, borderBottom: "2px solid #d946ef", borderRight: "2px solid #d946ef" },
];

export default function AthleteImage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={styles.wrapper}>
      {/* Animated glow blob behind image */}
      <div className={styles.glowBlob} />

      {/* Corner brackets */}
      {BRACKETS.map((s, i) => (
        <div key={i} className={styles.bracket} style={s} />
      ))}

      {/* Photo frame */}
      <div className={styles.frame}>
        <img
          src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=640&q=85&auto=format&fit=crop"
          alt="Fitness athlete training"
          onLoad={() => setLoaded(true)}
          className={`${styles.photo} ${loaded ? styles.photoLoaded : ""}`}
        />

        {/* Overlay layers */}
        <div className={styles.colorOverlay} />
        <div className={styles.tintOverlay} />
        <div className={styles.scanlines} />
        <div className={styles.bottomFade} />
        <div className={styles.edgeGlow} />

        {/* HUD data overlay */}
        <div className={styles.hud}>
          <div>
            <div className={styles.hudEyebrow}>ATHLETE PROFILE</div>
            <div className={styles.hudName}>ALEX MERCER</div>
          </div>
          <div className={styles.hudRight}>
            <div>PRO LEVEL</div>
            <div className={styles.hudRec}>●REC</div>
          </div>
        </div>
      </div>

      {/* Loading skeleton */}
      {!loaded && <div className={`${styles.skeleton} anim-shimmer`} />}

      {/* Ground shadow */}
      <div className={styles.groundShadow} />
    </div>
  );
}
