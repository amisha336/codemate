import { card } from "../styles/ui";

export default function AuthWrap({ title, sub, onBack, children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div style={{ width: "100%", maxWidth: 430 }} className="fu">
        {onBack && (
          <div
            onClick={onBack}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: "var(--text2)",
              cursor: "pointer",
              marginBottom: 18,
              fontSize: 14,
            }}
          >
            ← Back
          </div>
        )}
        <div style={card()}>
          <h2
            style={{
              fontFamily: "Syne,sans-serif",
              fontSize: 25,
              fontWeight: 800,
              textAlign: "center",
              marginBottom: sub ? 6 : 20,
            }}
          >
            {title}
          </h2>
          {sub && (
            <p style={{ color: "var(--text2)", textAlign: "center", marginBottom: 20, fontSize: 14 }}>
              {sub}
            </p>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

