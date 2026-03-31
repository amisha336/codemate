import { card, row } from "../../styles/ui";

export default function Complaints() {
  const items = [
    { id: 1, from: "Priya Mehta", against: "Kunal Verma", reason: "Spam posts", time: "2h ago", status: "pending" },
    { id: 2, from: "Aarav Shah", against: "Rohan Patel", reason: "Inappropriate content", time: "5h ago", status: "pending" },
    { id: 3, from: "Neha Sharma", against: "Dev Joshi", reason: "Harassment", time: "1d ago", status: "resolved" },
    { id: 4, from: "Ananya Singh", against: "Riya Gupta", reason: "Fake profile", time: "2d ago", status: "resolved" },
  ];
  return (
    <div style={{ padding: "26px 20px", maxWidth: 860, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Received Complaints</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        {items.map((c) => (
          <div key={c.id} style={card({ padding: "15px 18px" })}>
            <div style={row({ justifyContent: "space-between", flexWrap: "wrap", gap: 9 })}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 3, fontSize: 14 }}>
                  Report against <span style={{ color: "var(--accent)" }}>{c.against}</span>
                </div>
                <div style={{ color: "var(--text2)", fontSize: 12 }}>
                  By {c.from} · {c.time}
                </div>
                <div style={{ marginTop: 5, fontSize: 13 }}>
                  Reason: <span style={{ fontWeight: 600 }}>{c.reason}</span>
                </div>
              </div>
              <span
                style={{
                  background: c.status === "pending" ? "#fa82311a" : "#43e97b1a",
                  color: c.status === "pending" ? "#fa8231" : "#43e97b",
                  borderRadius: 6,
                  padding: "3px 11px",
                  fontSize: 12,
                  fontWeight: 600,
                  textTransform: "capitalize",
                  alignSelf: "flex-start",
                }}
              >
                {c.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

