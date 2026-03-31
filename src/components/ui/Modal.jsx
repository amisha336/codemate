import { useEffect } from "react";

export function Modal({ onClose, children, maxW = 520 }) {
  useEffect(() => {
    const h = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.72)",
        zIndex: 1200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        backdropFilter: "blur(6px)",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="fu"
        style={{
          width: "100%",
          maxWidth: maxW,
          background: "var(--card)",
          borderRadius: 18,
          border: "1px solid var(--border)",
          boxShadow: "0 8px 40px rgba(0,0,0,.35)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function ModalHeader({ title, onClose }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 22px 0" }}>
      <span style={{ fontWeight: 800, fontSize: 17, fontFamily: "Syne,sans-serif" }}>{title}</span>
      <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text2)", fontSize: 22 }}>
        ×
      </button>
    </div>
  );
}

