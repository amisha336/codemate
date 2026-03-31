import { card } from "../../styles/ui";

export default function AdminHome({ go }) {
  const stats = [
    { l: "Total Users", v: 1284, icon: "👥", c: "#6c63ff" },
    { l: "Total Posts", v: 4821, icon: "📝", c: "#ff6584" },
    { l: "Certificates", v: 328, icon: "🎓", c: "#43e97b" },
    { l: "Reports", v: 12, icon: "⚠️", c: "#fa8231" },
  ];
  return (
    <div style={{ padding: "26px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 5 }}>Admin Dashboard</h2>
      <p style={{ color: "var(--text2)", marginBottom: 22, fontSize: 14 }}>Manage users, posts, and platform activities</p>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 26 }}>
        {stats.map((s, i) => (
          <div key={i} style={card({ flex: "1 1 150px", padding: 18, borderLeft: "4px solid " + s.c })}>
            <div style={{ fontSize: 26, marginBottom: 5 }}>{s.icon}</div>
            <div style={{ fontFamily: "Syne,sans-serif", fontSize: 26, fontWeight: 800, color: s.c }}>{s.v.toLocaleString()}</div>
            <div style={{ color: "var(--text2)", fontSize: 13 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          ["manage-users", "👥", "Manage Users"],
          ["manage-posts", "📝", "Manage Posts"],
          ["complaints", "📋", "Complaints"],
          ["cert-gen", "🎓", "Generate Certificates"],
          ["analytics", "📊", "Analytics"],
          ["admin-messages", "💬", "Admin Messages"],
          ["admin-profile", "👤", "Admin Profile"],
        ].map(([p, icon, label]) => (
          <button
            key={p}
            onClick={() => go(p)}
            style={{
              ...card({ flex: "1 1 170px", padding: 20, cursor: "pointer", textAlign: "center", display: "block", border: "1px solid var(--border)" }),
              background: "var(--card)",
              fontFamily: "inherit",
            }}
          >
            <div style={{ fontSize: 34, marginBottom: 9 }}>{icon}</div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

