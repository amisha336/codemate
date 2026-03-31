import { useEffect, useState } from "react";
import Avatar from "../../components/Avatar";
import UserDetailPage from "../../components/social/UserDetailPage";
import { apiGetDirectoryUsers, apiGetUser } from "../../lib/api";
import { card, row } from "../../styles/ui";

export default function FollowersPage({ go }) {
  const [list, setList] = useState([]);
  const [sel, setSel] = useState(null);
  const [details, setDetails] = useState(null);
  const [search, setSearch] = useState("");
  const tog = (id, field) => setList((fl) => fl.map((f) => (f.id === id ? { ...f, [field]: !f[field] } : f)));
  useEffect(() => {
    apiGetDirectoryUsers()
      .then((res) => {
        const mapped = (res.users || []).map((u, idx) => ({
          id: u._id,
          idx,
          name: [u.name?.first, u.name?.last].filter(Boolean).join(" ") || "User",
          skills: u.skills || [],
          followers: 0,
          posts: u.postsCount || 0,
          bio: u.role || "Developer",
          following: false,
          blocked: false,
          requested: false,
          dp: u.profileImage ? `http://localhost:5000${u.profileImage}` : null,
          contact: u.contactNumber || "",
          place: [u.city, u.state, u.country].filter(Boolean).join(", "),
          certificates: u.certCount || 0,
        }));
        setList(mapped);
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!sel?.id) return;
    apiGetUser(sel.id)
      .then((res) => setDetails(res))
      .catch(() => setDetails(null));
  }, [sel?.id]);

  if (sel && details) {
    const mappedPosts = (details.posts || []).map((p, i) => ({
      id: p._id || i,
      author: sel.name,
      authorIdx: sel.idx || 0,
      time: new Date(p.createdAt || Date.now()).toLocaleString(),
      title: (p.content || "Post").slice(0, 40),
      content: p.content || "",
      image: p.image ? `http://localhost:5000${p.image}` : null,
      likes: p.likes?.length || 0,
      comments: p.comments?.length || 0,
      liked: false,
    }));
    return <UserDetailPage userData={sel} posts={mappedPosts} onBack={() => setSel(null)} onMessage={() => go("messaging", { id: sel.id, name: sel.name })} />;
  }

  const filtered = list.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: "26px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Followers & Network</h2>
      <input className="inp" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ marginBottom: 14, maxWidth: 280 }} />
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))", gap: 12 }}>
            {filtered.map((f) => (
              <div
                key={f.id}
                style={card({ padding: 13, cursor: "pointer", border: sel?.id === f.id ? "2px solid var(--accent)" : "1px solid var(--border)" })}
              >
                <div style={row({ gap: 9, marginBottom: 9 })} onClick={() => setSel(f)}>
                    <Avatar i={f.idx} src={f.dp} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{f.name}</div>
                    <div style={{ color: "var(--text2)", fontSize: 11 }}>{f.posts} posts • {f.certificates} certs</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 7 }}>
                  {f.skills.slice(0, 2).map((s) => (
                    <span key={s} style={{ background: "rgba(108,99,255,.12)", color: "var(--accent)", borderRadius: 5, padding: "2px 6px", fontSize: 10, fontWeight: 600 }}>
                      {s}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {f.following ? (
                    <button
                      onClick={() => tog(f.id, "following")}
                      style={{
                        background: "var(--bg3)",
                        border: "1px solid var(--border)",
                        borderRadius: 5,
                        padding: "2px 8px",
                        fontSize: 10,
                        cursor: "pointer",
                        color: "var(--text)",
                        fontFamily: "inherit",
                      }}
                    >
                      Unfollow
                    </button>
                  ) : f.requested ? (
                    <button
                      style={{
                        background: "var(--bg3)",
                        border: "1px solid var(--border)",
                        borderRadius: 5,
                        padding: "2px 8px",
                        fontSize: 10,
                        cursor: "default",
                        color: "var(--text2)",
                        fontFamily: "inherit",
                      }}
                    >
                      Requested
                    </button>
                  ) : (
                    <button
                      onClick={() => tog(f.id, "requested")}
                      style={{
                        background: "var(--accent)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 5,
                        padding: "2px 8px",
                        fontSize: 10,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      Follow
                    </button>
                  )}
                  <button
                    onClick={() => tog(f.id, "blocked")}
                    style={{
                      background: f.blocked ? "#ff44441a" : "var(--bg3)",
                      border: "1px solid " + (f.blocked ? "#ff4444" : "var(--border)"),
                      borderRadius: 5,
                      padding: "2px 7px",
                      fontSize: 10,
                      cursor: "pointer",
                      color: f.blocked ? "#ff4444" : "var(--text2)",
                      fontFamily: "inherit",
                    }}
                  >
                    {f.blocked ? "Unblock" : "Block"}
                  </button>
                  <button style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 5, padding: "2px 7px", fontSize: 10, cursor: "pointer", color: "var(--text2)", fontFamily: "inherit" }}>
                    Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {sel && (
          <div style={{ width: 250, flexShrink: 0 }}>
            <div className="fu" style={card({ position: "sticky", top: 72, padding: 18 })}>
              <div style={row({ justifyContent: "space-between", marginBottom: 13 })}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Profile</span>
                <button onClick={() => setSel(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text2)", fontSize: 17 }}>
                  ✕
                </button>
              </div>
              <div style={{ textAlign: "center", marginBottom: 13 }}>
                <Avatar i={sel.idx} size={68} name={sel.name} src={sel.dp} />
                <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 16, marginTop: 9 }}>{sel.name}</div>
                <div style={{ color: "var(--text2)", fontSize: 12, marginTop: 4 }}>{sel.bio}</div>
                <div style={{ color: "var(--text2)", fontSize: 12, marginTop: 4 }}>📞 {sel.contact || "Not added"}</div>
                <div style={{ color: "var(--text2)", fontSize: 12, marginTop: 4 }}>📍 {sel.place || "Not added"}</div>
              </div>
              <div style={row({ gap: 14, justifyContent: "center", marginBottom: 12 })}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{details?.posts?.length ?? sel.posts}</div>
                  <div style={{ color: "var(--text2)", fontSize: 11 }}>Posts</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{details?.certificates?.length ?? sel.certificates}</div>
                  <div style={{ color: "var(--text2)", fontSize: 11 }}>Certificates</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                {sel.skills.map((s) => (
                  <span key={s} style={{ background: "rgba(108,99,255,.12)", color: "var(--accent)", borderRadius: 5, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>
                    {s}
                  </span>
                ))}
              </div>
              <button
                onClick={() => go("messaging", { id: sel.id, name: sel.name })}
                style={{ marginTop: 12, width: "100%", background: "var(--accent)", color: "#fff", border: "none", borderRadius: 8, padding: "8px 10px", cursor: "pointer", fontWeight: 700 }}
              >
                💬 Message
              </button>
              {details?.posts?.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 6 }}>Posts</div>
                  <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
                    {details.posts.map((p) => (
                      <div key={p._id} style={{ minWidth: 130 }}>
                        {p.image ? (
                          <img src={`http://localhost:5000${p.image}`} alt="post" style={{ width: 130, height: 75, borderRadius: 8, objectFit: "cover", border: "1px solid var(--border)" }} />
                        ) : (
                          <div style={{ width: 130, height: 75, borderRadius: 8, border: "1px solid var(--border)", padding: 6, fontSize: 10, color: "var(--text2)", overflow: "hidden" }}>
                            {p.content}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {details?.certificates?.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 6 }}>Certificates</div>
                  <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
                    {details.certificates.map((c) => (
                      <img key={c._id} src={`http://localhost:5000${c.image}`} alt={c.title} style={{ width: 90, height: 60, borderRadius: 8, objectFit: "cover", border: "1px solid var(--border)" }} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

