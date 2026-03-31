import { useState } from "react";
import Avatar from "../../components/Avatar";
import { POSTS } from "../../data/mockData";
import { card } from "../../styles/ui";

export default function ManagePosts() {
  const [posts, setPosts] = useState(POSTS.map((p) => ({ ...p })));
  return (
    <div style={{ padding: "26px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Manage Posts</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {posts.map((p) => (
          <div key={p.id} style={card({ display: "flex", gap: 11, alignItems: "center", padding: "13px 16px" })}>
            <Avatar i={p.authorIdx} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{p.title}</div>
              <div style={{ color: "var(--text2)", fontSize: 11 }}>
                by {p.author} · {p.time} · ❤️ {p.likes} · 💬 {p.comments}
              </div>
            </div>
            <button
              onClick={() => setPosts((ps) => ps.filter((q) => q.id !== p.id))}
              style={{ background: "#ff44441a", border: "1px solid #ff4444", borderRadius: 8, padding: "4px 11px", cursor: "pointer", color: "#ff4444", fontSize: 12, fontFamily: "inherit" }}
            >
              🗑️ Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

