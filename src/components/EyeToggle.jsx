export default function EyeToggle({ show, toggle }) {
  return (
    <button
      type="button"
      onClick={toggle}
      style={{
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: 18,
        padding: 0,
        lineHeight: 1,
      }}
    >
      {show ? "🙈" : "👁️"}
    </button>
  );
}

