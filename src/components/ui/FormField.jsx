export default function FormField({ label, req, err, children }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <label style={{ fontWeight: 650, fontSize: 12.5, display: "block", marginBottom: 4 }}>
        {label}
        {req && <span style={{ color: "#ff4444", marginLeft: 2 }}>*</span>}
      </label>
      {children}
      {err && <div style={{ color: "#ff4444", fontSize: 11.5, marginTop: 3 }}>{err}</div>}
    </div>
  );
}

