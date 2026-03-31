import { useState } from "react";
import Avatar from "../../components/Avatar";
import { NAMES } from "../../data/mockData";
import { btn, card, row } from "../../styles/ui";

export default function ManageUsers() {
  const [users] = useState([
    { id: 1, name: "Demo User", email: "user@demo.com", posts: 18, followers: 247, rating: "4.5", reported: false },
    ...Array.from({ length: 14 }, (_, i) => ({
      id: i + 2,
      name: NAMES[i + 1],
      email: "user" + (i + 1) + "@mail.com",
      posts: 5 + i * 2,
      followers: 50 + i * 30,
      rating: (3.5 + i * 0.1).toFixed(1),
      reported: i < 2,
    })),
  ]);
  const [deleted, setDeleted] = useState([]);
  const [sel, setSel] = useState(null);

  return (
    <div style={{ padding: "26px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Manage Users</h2>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg3)" }}>
              {["User", "Email", "Posts", "Followers", "Rating", "Status", "Action"].map((h) => (
                <th key={h} style={{ padding: "11px 13px", textAlign: "left", fontWeight: 700, fontSize: 12, color: "var(--text2)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users
              .filter((u) => !deleted.includes(u.id))
              .map((u) => (
                <tr key={u.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "10px 13px" }}>
                    <div style={row({ gap: 9, cursor: "pointer" })} onClick={() => setSel(u)}>
                      <Avatar i={u.id - 1} size={30} />
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 13px", color: "var(--text2)", fontSize: 12 }}>{u.email}</td>
                  <td style={{ padding: "10px 13px", fontWeight: 600, fontSize: 13 }}>{u.posts}</td>
                  <td style={{ padding: "10px 13px", fontWeight: 600, fontSize: 13 }}>{u.followers}</td>
                  <td style={{ padding: "10px 13px", fontSize: 13 }}>⭐ {u.rating}</td>
                  <td style={{ padding: "10px 13px" }}>
                    <span
                      style={{
                        background: u.reported ? "#ff44441a" : "#43e97b1a",
                        color: u.reported ? "#ff4444" : "#43e97b",
                        borderRadius: 6,
                        padding: "2px 9px",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {u.reported ? "Reported" : "Active"}
                    </span>
                  </td>
                  <td style={{ padding: "10px 13px" }}>
                    <button
                      onClick={() => setDeleted((d) => [...d, u.id])}
                      style={{ background: "#ff44441a", border: "1px solid #ff4444", borderRadius: 6, padding: "3px 9px", cursor: "pointer", color: "#ff4444", fontSize: 11, fontFamily: "inherit" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {sel && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.65)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div className="fu" style={card({ width: "100%", maxWidth: 380 })}>
            <div style={row({ justifyContent: "space-between", marginBottom: 16 })}>
              <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 18 }}>User Details</h3>
              <button onClick={() => setSel(null)} style={{ background: "none", border: "none", fontSize: 19, cursor: "pointer", color: "var(--text2)" }}>
                ✕
              </button>
            </div>
            <div style={{ textAlign: "center", marginBottom: 14 }}>
              <Avatar i={sel.id - 1} size={68} />
              <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 17, marginTop: 9 }}>{sel.name}</div>
              <div style={{ color: "var(--text2)", fontSize: 13 }}>{sel.email}</div>
            </div>
            <div style={row({ gap: 18, justifyContent: "center", marginBottom: 16 })}>
              {[
                [sel.posts, "Posts"],
                [sel.followers, "Followers"],
                ["⭐" + sel.rating, "Rating"],
              ].map(([v, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: 17 }}>{v}</div>
                  <div style={{ color: "var(--text2)", fontSize: 11 }}>{l}</div>
                </div>
              ))}
            </div>
            <button style={btn({ width: "100%" })} onClick={() => setSel(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

