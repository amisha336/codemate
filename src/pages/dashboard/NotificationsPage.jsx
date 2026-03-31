import Avatar from "../../components/Avatar";
import { btnO, card, row } from "../../styles/ui";

export default function NotificationsPage({ notifs, setNotifs }) {
  return (
    <div style={{ padding: "26px 20px", maxWidth: 680, margin: "0 auto" }}>
      <div style={row({ justifyContent: "space-between", marginBottom: 18 })}>
        <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800 }}>Notifications</h2>
        <button style={btnO({ padding: "6px 13px", fontSize: 12 })} onClick={() => setNotifs((ns) => ns.map((n) => ({ ...n, read: true })))}>
          Mark all read
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {notifs.map((n) => (
          <div
            key={n.id}
            onClick={() => setNotifs((ns) => ns.map((x) => (x.id === n.id ? { ...x, read: true } : x)))}
            style={{
              ...card({ padding: "13px 16px", cursor: "pointer" }),
              background: !n.read ? "rgba(108,99,255,.07)" : "var(--card)",
              border: !n.read ? "1px solid rgba(108,99,255,.3)" : "1px solid var(--border)",
            }}
          >
            <div style={row({ gap: 11 })}>
              <Avatar i={n.ui} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 700 }}>{n.user}</span> <span style={{ color: "var(--text2)" }}>{n.action}</span>
                  {n.detail && <span style={{ color: "var(--accent)", fontWeight: 600 }}> "{n.detail}"</span>}
                </div>
                <div style={{ color: "var(--text2)", fontSize: 11, marginTop: 3 }}>{n.time}</div>
              </div>
              {!n.read && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

