import { row } from "../../styles/ui";

export default function AdminNav({ dark, setDark, go, page, onLogout }) {
  const items = [
    ["admin-home", "🏠", "Home"],
    ["manage-users", "👥", "Users"],
    ["manage-posts", "📝", "Posts"],
    ["complaints", "📋", "Complaints"],
    ["cert-gen", "🎓", "Certs"],
    ["analytics", "📊", "Analytics"],
    ["admin-messages", "💬", "Messages"],
    ["admin-profile", "👤", "Profile"],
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
        <span style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 17, color: "#ff6584" }}>⌨️ Admin Panel</span>
        <div style={row({ gap: 4 })}>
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
              }}
            >
              {icon} {label}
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

