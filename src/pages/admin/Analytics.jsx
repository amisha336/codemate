import { useMemo, useState } from "react";
import { card, inp } from "../../styles/ui";

const ANALYTICS = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  registrations: [45, 72, 88, 103, 129, 157, 143, 198, 211, 234, 267, 312],
  posts: [120, 189, 234, 287, 341, 398, 367, 445, 512, 578, 634, 712],
  comments: [380, 520, 610, 740, 890, 1020, 960, 1180, 1340, 1510, 1680, 1920],
  certs: [8, 15, 22, 31, 28, 41, 38, 52, 47, 61, 58, 74],
  reported: [3, 5, 4, 8, 6, 11, 9, 13, 12, 17, 15, 21],
};

function MetricCard({ title, value, color }) {
  return (
    <div style={card({ flex: "1 1 180px", padding: 16, borderLeft: `4px solid ${color}` })}>
      <div style={{ color: "var(--text2)", fontSize: 12, fontWeight: 600 }}>{title}</div>
      <div style={{ color, fontWeight: 800, fontSize: 24, marginTop: 6 }}>{value.toLocaleString()}</div>
    </div>
  );
}

export default function Analytics() {
  const [month, setMonth] = useState("all");

  const data = useMemo(() => {
    if (month === "all") return ANALYTICS;
    const idx = ANALYTICS.months.indexOf(month);
    const start = Math.max(0, idx - 2);
    const end = idx + 1;
    const slice = (arr) => arr.slice(start, end);
    return {
      months: slice(ANALYTICS.months),
      registrations: slice(ANALYTICS.registrations),
      posts: slice(ANALYTICS.posts),
      comments: slice(ANALYTICS.comments),
      certs: slice(ANALYTICS.certs),
      reported: slice(ANALYTICS.reported),
    };
  }, [month]);

  return (
    <div style={{ padding: "26px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800 }}>Analytics</h2>
        <select style={{ ...inp, width: 140 }} value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="all">All Months</option>
          {ANALYTICS.months.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <MetricCard title="Registrations" value={data.registrations[data.registrations.length - 1]} color="#6c63ff" />
        <MetricCard title="Posts" value={data.posts[data.posts.length - 1]} color="#43e97b" />
        <MetricCard title="Comments" value={data.comments[data.comments.length - 1]} color="#fa8231" />
        <MetricCard title="Certificates" value={data.certs[data.certs.length - 1]} color="#a29bfe" />
        <MetricCard title="Reported" value={data.reported[data.reported.length - 1]} color="#ff6584" />
      </div>
    </div>
  );
}
