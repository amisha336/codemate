import { useMemo, useState } from "react";
import Avatar from "../Avatar";

const IMG_BGS = [
  "linear-gradient(135deg,#667eea,#764ba2)",
  "linear-gradient(135deg,#f093fb,#f5576c)",
  "linear-gradient(135deg,#4facfe,#00f2fe)",
  "linear-gradient(135deg,#43e97b,#38f9d7)",
];

export default function PostCard({ post, user, onUserClick }) {
  const [liked, setLiked] = useState(Boolean(post?.liked));
  const [likes, setLikes] = useState(Number(post?.likes || 0));
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(() =>
    (post?.commentsList || []).map((c, i) => ({ id: i + 1, ...c })),
  );

  const safeTitle = post?.title || "Post";
  const safeDesc = post?.content || post?.description || "";

  const commentCount = useMemo(() => comments.length || Number(post?.comments || 0), [comments.length, post?.comments]);

  function toggleLike() {
    setLiked((v) => !v);
    setLikes((v) => (liked ? v - 1 : v + 1));
  }

  function sendComment() {
    if (!newComment.trim()) return;
    setComments((arr) => [
      {
        id: Date.now(),
        author: user?.name || "You",
        text: newComment.trim(),
      },
      ...arr,
    ]);
    setNewComment("");
  }

  return (
    <div className="card" style={{ marginBottom: 12, overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px 8px" }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", cursor: onUserClick ? "pointer" : "default" }} onClick={onUserClick}>
          <Avatar i={post?.authorIdx || 0} name={post?.author || "User"} src={post?.profileImage || null} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 13 }}>{post?.author || "User"}</div>
            <div style={{ color: "var(--text2)", fontSize: 11.5 }}>{post?.time || "just now"}</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 14px 10px" }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{safeTitle}</div>
        <div style={{ color: "var(--text2)", fontSize: 12.5, lineHeight: 1.6 }}>{safeDesc}</div>
      </div>

      {post?.image ? (
        <img src={post.image} alt={safeTitle} style={{ width: "100%", maxHeight: 260, objectFit: "cover", display: "block" }} />
      ) : (
        <div style={{ background: IMG_BGS[(post?.id || 1) % IMG_BGS.length], height: 140, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.7)", fontSize: 32 }}>
          🖼️
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 14px", color: "var(--text2)", fontSize: 12, borderTop: "1px solid var(--border)" }}>
        <span>❤️ {likes} likes</span>
        <span onClick={() => setShowComments((v) => !v)} style={{ cursor: "pointer" }}>💬 {commentCount} comments</span>
      </div>

      <div style={{ display: "flex", gap: 2, padding: "4px 10px 10px" }}>
        <button onClick={toggleLike} style={{ flex: 1, background: liked ? "rgba(231,76,60,.08)" : "transparent", color: liked ? "#ff4444" : "var(--text2)", border: "none", borderRadius: 8, padding: "7px 0", cursor: "pointer", fontWeight: 600 }}>
          {liked ? "❤️ Liked" : "🤍 Like"}
        </button>
        <button onClick={() => setShowComments((v) => !v)} style={{ flex: 1, background: showComments ? "rgba(108,99,255,.08)" : "transparent", color: showComments ? "var(--accent)" : "var(--text2)", border: "none", borderRadius: 8, padding: "7px 0", cursor: "pointer", fontWeight: 600 }}>
          💬 Comment
        </button>
      </div>

      {showComments && (
        <div style={{ borderTop: "1px solid var(--border)", padding: "10px 14px", background: "var(--bg3)" }}>
          <div style={{ display: "flex", gap: 7, marginBottom: 10 }}>
            <input className="inp" style={{ flex: 1 }} placeholder="Write a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendComment()} />
            <button className="btn" style={{ padding: "7px 12px" }} onClick={sendComment}>Send</button>
          </div>
          {comments.map((c) => (
            <div key={c.id} style={{ marginBottom: 7 }}>
              <div style={{ fontWeight: 600, fontSize: 12 }}>{c.author}</div>
              <div style={{ color: "var(--text2)", fontSize: 12.5 }}>{c.text}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
