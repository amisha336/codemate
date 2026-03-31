import { useMemo } from "react";
import Avatar from "../Avatar";
import PostCard from "./PostCard";
import { card } from "../../styles/ui";

export default function UserDetailPage({ userData, posts, onBack, onMessage }) {
  const filteredPosts = useMemo(() => posts.slice(0, 6), [posts]);

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: 20 }}>
      <button onClick={onBack} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13, marginBottom: 14 }}>
        ← Back
      </button>

      <div style={{ ...card({ marginBottom: 14 }), overflow: "hidden" }}>
        <div style={{ background: "linear-gradient(135deg,var(--accent),#a29bfe)", height: 90 }} />
        <div style={{ padding: "0 18px 18px", marginTop: -36 }}>
          <Avatar i={userData?.idx || 0} name={userData?.name || "User"} src={userData?.dp || null} size={74} />
          <h2 style={{ fontWeight: 800, fontSize: 19, marginTop: 8 }}>{userData?.name}</h2>
          <div style={{ color: "var(--text2)", fontSize: 12.5, marginTop: 4 }}>{userData?.bio || "Developer profile"}</div>
          <div style={{ color: "var(--text2)", fontSize: 12.5, marginTop: 4 }}>📞 {userData?.contact || "Not added"}</div>
          <div style={{ marginTop: 10, display: "flex", gap: 7, flexWrap: "wrap" }}>
            {(userData?.skills || []).map((s) => (
              <span key={s} style={{ background: "rgba(108,99,255,.12)", color: "var(--accent)", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{s}</span>
            ))}
          </div>
          <button onClick={onMessage} className="btn" style={{ marginTop: 12, padding: "8px 14px" }}>💬 Message</button>
        </div>
      </div>

      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>Posts</div>
      {filteredPosts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}
