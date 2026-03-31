import { row } from "../../styles/ui";

export default function DashNav({ dark, setDark, go, page, unread, onLogout }) {
  const items = [
    ["dash-home", "🏠", "Home"],
    ["messaging", "💬", "Messaging"],
    ["my-posts", "📝", "My Posts"],
    ["followers", "👥", "Followers"],
    ["notifications", "🔔", "Notifications"],
    ["profile", "👤", "Profile"],
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 999,
        background: dark ? "rgba(13,13,17,.97)" : "rgba(255,255,255,.97)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 20px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", ...row({ justifyContent: "space-between", height: 60 }) }}>
        <span style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 19, color: "var(--accent)" }}>⌨️ CodeMate</span>
        <div style={row({ gap: 4, flexWrap: "wrap" })}>
          {items.map(([p, icon, label]) => (
            <button
              key={p}
              onClick={() => go(p)}
              style={{
                background: page === p ? "var(--accent)" : "transparent",
                color: page === p ? "#fff" : "var(--text)",
                border: "none",
                borderRadius: 8,
                padding: "6px 10px",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "inherit",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {icon} {label}
              {p === "notifications" && unread > 0 && (
                <span
                  style={{
                    background: "#ff4444",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 16,
                    height: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 9,
                    fontWeight: 700,
                  }}
                >
                  {unread}
                </span>
              )}
            </button>
          ))}
          <button
            onClick={() => setDark((d) => !d)}
            style={{
              background: "var(--bg3)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "6px 10px",
              cursor: "pointer",
              fontSize: 15,
            }}
          >
            {dark ? "☀️" : "🌙"}
          </button>
          <button
            onClick={onLogout}
            style={{
              background: "#ff4444",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

