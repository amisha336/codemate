import { useState } from "react";
import { NAMES } from "../../data/mockData";
import { btn, card, fg, inp, lbl, req } from "../../styles/ui";

export default function CertGen() {
  const [f, sf] = useState({ user: "", cert: "", date: "" });
  const [done, setDone] = useState(false);

  return (
    <div style={{ padding: "26px 20px", maxWidth: 580, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Generate Certificate</h2>
      <div style={card()}>
        <div style={fg}>
          <label style={lbl}>
            Select User<span style={req}>*</span>
          </label>
          <select
            style={inp}
            value={f.user}
            onChange={(e) => {
              sf((v) => ({ ...v, user: e.target.value }));
              setDone(false);
            }}
          >
            <option value="">-- Select User --</option>
            {NAMES.slice(0, 15).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div style={fg}>
          <label style={lbl}>
            Certificate Name<span style={req}>*</span>
          </label>
          <input style={inp} placeholder="e.g. React Developer Certificate" value={f.cert} onChange={(e) => sf((v) => ({ ...v, cert: e.target.value }))} />
        </div>
        <div style={fg}>
          <label style={lbl}>Issue Date</label>
          <input style={inp} type="date" value={f.date} onChange={(e) => sf((v) => ({ ...v, date: e.target.value }))} />
        </div>
        <button style={btn({ width: "100%", marginBottom: 13 })} onClick={() => f.user && f.cert && setDone(true)}>
          🎓 Generate & Send
        </button>
        {done && (
          <div style={{ background: "#43e97b1a", border: "1px solid #43e97b", borderRadius: 10, padding: 13, textAlign: "center", color: "#43e97b", fontWeight: 700, fontSize: 14 }}>
            ✅ Certificate sent to {f.user}!
          </div>
        )}
      </div>

      {done && (
        <div className="fu" style={{ marginTop: 18, background: "linear-gradient(135deg,#6c63ff,#a29bfe)", borderRadius: 16, color: "#fff", textAlign: "center", padding: "32px 22px" }}>
          <div style={{ fontSize: 40, marginBottom: 9 }}>🎓</div>
          <div style={{ fontFamily: "Syne,sans-serif", fontSize: 20, fontWeight: 800, marginBottom: 7 }}>Certificate of Achievement</div>
          <div style={{ opacity: 0.8, marginBottom: 9, fontSize: 14 }}>This certifies that</div>
          <div style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 7 }}>{f.user}</div>
          <div style={{ opacity: 0.8, marginBottom: 7, fontSize: 14 }}>has successfully completed</div>
          <div style={{ fontFamily: "Syne,sans-serif", fontSize: 17, fontWeight: 700 }}>{f.cert}</div>
          <div style={{ opacity: 0.7, marginTop: 9, fontSize: 12 }}>{f.date || new Date().toLocaleDateString()}</div>
        </div>
      )}
    </div>
  );
}

