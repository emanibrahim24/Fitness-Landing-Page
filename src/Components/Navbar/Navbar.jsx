import styles from "./Navbar.module.css";

const NAV_LINKS = ["Programs", "Coaches", "Nutrition", "Community"];

export default function Navbar({ dark, onToggleTheme }) {
  return (
    <nav
      className={styles.nav}
      style={{
        borderBottomColor: dark
          ? "rgba(124,58,237,0.15)"
          : "rgba(124,58,237,0.1)",
      }}
    >
      <div className={`${styles.inner} navbar-inner`}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logoIcon}>⚡</div>
          <span
            className={styles.logoText}
            style={{ color: dark ? "var(--color-white)" : "#1e0a3c" }}
          >
            AURA<span className={styles.logoAccent}>FIT</span>
          </span>
        </div>

        {/* Links */}
        <ul className={`${styles.links} navbar-links`}>
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a
                href="#"
                className={styles.link}
                style={{ color: dark ? "var(--color-muted)" : "#6b4fa0" }}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className={styles.right}>
          {/* Dark/light toggle */}
          {onToggleTheme && (
            <button className={styles.themeToggle} onClick={onToggleTheme}>
              <span>{dark ? "🌙" : "☀️"}</span>
              <span className={styles.themeLabel} style={{ color: "var(--color-violet-bright)" }}>
                {dark ? "DARK" : "LIGHT"}
              </span>
            </button>
          )}
          <button className={styles.ctaBtn}>JOIN NOW</button>
        </div>
      </div>
    </nav>
  );
}
