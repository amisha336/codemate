export const card = (extra = {}) => ({
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: 16,
  boxShadow: "var(--shadow)",
  padding: 22,
  ...extra,
});

export const btn = (extra = {}) => ({
  background: "var(--accent)",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  padding: "10px 22px",
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  fontFamily: "inherit",
  ...extra,
});

export const btnO = (extra = {}) => ({
  background: "transparent",
  color: "var(--accent)",
  border: "2px solid var(--accent)",
  borderRadius: 10,
  padding: "8px 20px",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  fontFamily: "inherit",
  ...extra,
});

export const inp = {
  background: "var(--bg3)",
  color: "var(--text)",
  border: "1.5px solid var(--border)",
  borderRadius: 10,
  padding: "10px 14px",
  fontSize: 15,
  width: "100%",
  outline: "none",
  fontFamily: "inherit",
};

export const row = (extra = {}) => ({ display: "flex", alignItems: "center", ...extra });

export const fg = { marginBottom: 15 };
export const lbl = { fontWeight: 600, fontSize: 14, marginBottom: 5, display: "block" };
export const req = { color: "#ff4444", marginLeft: 2 };
export const err = { color: "#ff4444", fontSize: 12, marginTop: 3 };
