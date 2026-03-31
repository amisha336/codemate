import { btn, row } from "../../styles/ui";

export default function PubNav({ dark, setDark, go }) {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 999,
        background: dark ? "rgba(13,13,17,.95)" : "rgba(245,245,247,.95)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 20px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", ...row({ justifyContent: "space-between", height: 60 }) }}>
        <span
          style={{
            fontFamily: "Syne,sans-serif",
            fontWeight: 800,
            fontSize: 21,
            color: "var(--accent)",
            cursor: "pointer",
          }}
          onClick={() => go("home")}
        >
          ⌨️ CodeMate
        </span>
        <div style={row({ gap: 8 })}>
          {[
            ["home", "Home"],
            ["about", "About Us"],
          ].map(([p, l]) => (
            <button
              key={p}
              onClick={() => go(p)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text)",
                fontWeight: 600,
                fontSize: 14,
                cursor: "pointer",
                padding: "6px 10px",
                borderRadius: 8,
                fontFamily: "inherit",
              }}
            >
              {l}
            </button>
          ))}
          <button onClick={() => go("login")} style={btn({ padding: "7px 18px", fontSize: 14 })}>
            Login
          </button>
          <button
            onClick={() => setDark((d) => !d)}
            style={{
              background: "var(--bg3)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "6px 11px",
              cursor: "pointer",
              fontSize: 17,
            }}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}

