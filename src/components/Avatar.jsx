import { COLORS, NAMES } from "../data/mockData";

const getAv = (i) => ({
  bg: COLORS[i % COLORS.length],
  letter: NAMES[i % NAMES.length][0],
  name: NAMES[i % NAMES.length],
});

export default function Avatar({ i = 0, size = 40, name, src }) {
  const a = getAv(i);
  const displayName = name || a.name;
  const letter = (displayName || "?").charAt(0).toUpperCase();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: a.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: 700,
        fontSize: size * 0.38,
        flexShrink: 0,
      }}
      title={displayName}
    >
      {src ? <img src={src} alt={displayName} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : letter || a.letter}
    </div>
  );
}

