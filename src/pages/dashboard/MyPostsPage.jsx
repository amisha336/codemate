import { useEffect, useState } from "react";
import Avatar from "../../components/Avatar";
import { POSTS } from "../../data/mockData";
import { apiCreatePost, apiDeletePost, apiGetPosts, apiUpdatePost } from "../../lib/api";
import { btn, btnO, card, fg, inp, lbl, req, row } from "../../styles/ui";

export default function MyPostsPage({ user }) {
  const [posts, setPosts] = useState(
    POSTS.slice(0, 5).map((p) => ({ ...p, author: user?.name || "You", authorIdx: 0 })),
  );
  const [modal, setModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title: "", content: "", preview: null });
  useEffect(() => {
    apiGetPosts()
      .then((res) => {
        const mine = (res.posts || [])
          .filter((p) => !user?.id || p.userId?._id === user.id)
          .map((p) => ({
            id: p._id,
            author: user?.name || "You",
            authorIdx: 0,
            title: p.content?.slice(0, 40) || "Post",
            content: p.content,
            likes: p.likes?.length || 0,
            comments: p.comments?.length || 0,
            time: new Date(p.createdAt).toLocaleString(),
            liked: false,
            image: p.image ? `http://localhost:5000${p.image}` : null,
          }));
        if (mine.length) setPosts(mine);
      })
      .catch(() => {});
  }, [user?.id, user?.name]);

  const openCreate = () => {
    setForm({ title: "", content: "", preview: null });
    setEditId(null);
    setModal(true);
  };
  const openEdit = (p) => {
    setForm({ title: p.title, content: p.content, preview: null });
    setEditId(p.id);
    setModal(true);
  };
  const del = (id) => {
    setPosts((ps) => ps.filter((p) => p.id !== id));
    apiDeletePost(id).catch(() => {});
  };
  const handleImg = (e) => {
    const file = e.target.files[0];
    if (file) setForm((v) => ({ ...v, preview: URL.createObjectURL(file), file }));
  };

  function save() {
    if (!form.title.trim()) return;
    if (editId) {
      setPosts((ps) => ps.map((p) => (p.id === editId ? { ...p, title: form.title, content: form.content, image: form.preview || p.image } : p)));
      const fd = new FormData();
      fd.append("content", form.content || form.title);
      if (form.file) fd.append("image", form.file);
      apiUpdatePost(editId, fd).catch(() => {});
    } else
      setPosts((ps) => [
        {
          id: Date.now(),
          author: user?.name || "You",
          authorIdx: 0,
          title: form.title,
          content: form.content,
          likes: 0,
          comments: 0,
          time: "just now",
          liked: false,
          image: form.preview || null,
        },
        ...ps,
      ]);
    if (!editId) {
      const fd = new FormData();
      fd.append("content", form.content || form.title);
      if (form.file) fd.append("image", form.file);
      apiCreatePost(fd).catch(() => {});
    }
    setModal(false);
  }

  return (
    <div style={{ padding: "26px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={row({ justifyContent: "space-between", marginBottom: 20 })}>
        <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800 }}>My Posts</h2>
        <button style={btn()} onClick={openCreate}>
          + Create Post
        </button>
      </div>

      {modal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.65)",
            zIndex: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
          onClick={(e) => e.target === e.currentTarget && setModal(false)}
        >
          <div className="fu" style={card({ width: "100%", maxWidth: 520, maxHeight: "88vh", overflowY: "auto" })}>
            <div style={row({ justifyContent: "space-between", marginBottom: 16 })}>
              <h3 style={{ fontFamily: "Syne,sans-serif", fontSize: 19, fontWeight: 700 }}>{editId ? "Edit Post" : "Create Post"}</h3>
              <button
                onClick={() => setModal(false)}
                style={{ background: "none", border: "none", fontSize: 19, cursor: "pointer", color: "var(--text2)" }}
              >
                ✕
              </button>
            </div>
            <div style={fg}>
              <label style={lbl}>
                Title<span style={req}>*</span>
              </label>
              <input style={inp} placeholder="Post title..." value={form.title} onChange={(e) => setForm((v) => ({ ...v, title: e.target.value }))} />
            </div>
            <div style={fg}>
              <label style={lbl}>Content</label>
              <textarea
                style={{ ...inp, resize: "vertical" }}
                rows={4}
                placeholder="Write your content..."
                value={form.content}
                onChange={(e) => setForm((v) => ({ ...v, content: e.target.value }))}
              />
            </div>
            <div style={fg}>
              <label style={lbl}>Image / Video</label>
              <div style={{ border: "2px dashed var(--border)", borderRadius: 10, padding: 13, position: "relative", minHeight: 72 }}>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleImg}
                  style={{ opacity: 0, position: "absolute", inset: 0, cursor: "pointer", zIndex: 1 }}
                />
                {form.preview ? (
                  <div style={{ position: "relative" }}>
                    <img src={form.preview} style={{ width: "100%", maxHeight: 170, objectFit: "cover", borderRadius: 8 }} alt="preview" />
                    <button
                      onClick={() => setForm((v) => ({ ...v, preview: null }))}
                      style={{
                        position: "absolute",
                        top: 5,
                        right: 5,
                        background: "#ff4444",
                        color: "#fff",
                        border: "none",
                        borderRadius: "50%",
                        width: 24,
                        height: 24,
                        cursor: "pointer",
                        fontSize: 12,
                        zIndex: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div style={{ textAlign: "center", color: "var(--text2)", pointerEvents: "none" }}>
                    <div style={{ fontSize: 26 }}>📎</div>
                    <div style={{ fontSize: 13 }}>Click to upload image or video</div>
                  </div>
                )}
              </div>
            </div>
            <div style={row({ gap: 9 })}>
              <button style={btn({ flex: 1 })} onClick={save}>
                Save Post
              </button>
              <button style={btnO()} onClick={() => setModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {posts.length === 0 ? (
        <div style={card({ textAlign: "center", padding: "50px 20px" })}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>📭</div>
          <div style={{ fontWeight: 700, fontSize: 17 }}>No Posts Yet</div>
          <div style={{ color: "var(--text2)", marginTop: 7, fontSize: 14 }}>Create your first post!</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {posts.map((p) => (
            <div key={p.id} className="fu" style={card({ padding: 16 })}>
              <div style={row({ gap: 11, marginBottom: 11 })}>
                <Avatar i={p.authorIdx} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{p.author}</div>
                  <div style={{ color: "var(--text2)", fontSize: 12 }}>{p.time}</div>
                </div>
                <div style={row({ gap: 7 })}>
                  <button
                    onClick={() => openEdit(p)}
                    style={{
                      background: "var(--bg3)",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                      padding: "5px 11px",
                      cursor: "pointer",
                      color: "var(--text)",
                      fontSize: 12,
                      fontFamily: "inherit",
                    }}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => del(p.id)}
                    style={{
                      background: "#ff44441a",
                      border: "1px solid #ff4444",
                      borderRadius: 8,
                      padding: "5px 11px",
                      cursor: "pointer",
                      color: "#ff4444",
                      fontSize: 12,
                      fontFamily: "inherit",
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: "var(--accent)", marginBottom: 5, fontSize: 15 }}>{p.title}</div>
              <div style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.6, marginBottom: 9 }}>{p.content}</div>
              {p.image && <img src={p.image} alt={p.title} style={{ width: "100%", maxHeight: 260, objectFit: "cover", borderRadius: 10, marginBottom: 10 }} />}
              <div style={row({ gap: 14 })}>
                <span style={{ color: "var(--text2)", fontSize: 13 }}>❤️ {p.likes}</span>
                <span style={{ color: "var(--text2)", fontSize: 13 }}>💬 {p.comments}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

