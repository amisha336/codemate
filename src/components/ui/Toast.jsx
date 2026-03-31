import { useEffect } from "react";

export default function Toast({ msg, onDone, tone = "success" }) {
  useEffect(() => {
    const t = setTimeout(() => onDone?.(), 3200);
    return () => clearTimeout(t);
  }, [onDone]);

  const bg = tone === "error" ? "#ff4444" : "#22c55e";
  return (
    <div
      className="fu"
      style={{
        position: "fixed",
        top: 72,
        left: "50%",
        transform: "translateX(-50%)",
        background: bg,
        color: "#fff",
        borderRadius: 12,
        padding: "13px 22px",
        fontWeight: 800,
        fontSize: 14,
        zIndex: 2000,
        boxShadow: "0 4px 24px rgba(0,0,0,.18)",
        whiteSpace: "nowrap",
      }}
    >
      {msg}
    </div>
  );
}

