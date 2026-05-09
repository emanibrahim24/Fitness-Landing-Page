import { useState } from "react";
import styles from "./GlassCard.module.css";

export default function GlassCard({ children, style = {}, className = "", hover = true }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      className={`${styles.card} ${hov ? styles.hovered : ""} ${className}`}
      style={style}
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
    >
      {children}
    </div>
  );
}
