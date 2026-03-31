import { useEffect, useState } from "react";
import Avatar from "../../components/Avatar";
import PostCard from "../../components/social/PostCard";
import UserDetailPage from "../../components/social/UserDetailPage";
import { FOLLOWERS, POSTS } from "../../data/mockData";
import { apiGetPosts } from "../../lib/api";
import { card, row } from "../../styles/ui";

export default function DashHome({ user, go }) {
  const [posts, setPosts] = useState(POSTS.map((p) => ({ ...p })));
  const [viewUser, setViewUser] = useState(null);
  useEffect(() => {
    let mounted = true;
    apiGetPosts()
      .then((res) => {
        if (!mounted) return;
        const mapped = (res.posts || []).map((p, idx) => ({
          id: p._id || idx,
          authorIdx: idx,
          author: [p.userId?.name?.first, p.userId?.name?.last].filter(Boolean).join(" ") || "User",
          title: p.content?.slice(0, 42) || "Post",
          content: p.content || "",
          likes: p.likes?.length || 0,
          comments: p.comments?.length || 0,
          time: new Date(p.createdAt).toLocaleString(),
          liked: false,
          image: p.image ? `http://localhost:5000${p.image}` : null,
          profileImage: p.userId?.profileImage ? `http://localhost:5000${p.userId.profileImage}` : null,
        }));
        if (mapped.length) setPosts(mapped);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);
  const stats = [
    { l: "Posts", v: 18, icon: "📝" },
    { l: "Followers", v: 247, icon: "👥" },
    { l: "Certificates", v: 5, icon: "🎓" },
    { l: "Likes", v: 1482, icon: "❤️" },
  ];
  const toggleLike = (id) =>
    setPosts((ps) =>
      ps.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p,
      ),
    );

  if (viewUser) {
    const userPosts = posts.filter((_, i) => i % 4 === (viewUser.idx || 0) % 4);
    return <UserDetailPage userData={viewUser} posts={userPosts} onBack={() => setViewUser(null)} onMessage={() => go("messaging", { id: viewUser.id, name: viewUser.name })} />;
  }

  return (
    <div style={{ padding: "26px 20px", maxWidth: 1360, margin: "0 auto", display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{ width: 230, flexShrink: 0 }} className="hide-md">
        <div style={card({ overflow: "hidden", marginBottom: 12, padding: 0 })}>
          <div style={{ background: "linear-gradient(135deg,var(--accent),#a29bfe)", height: 56 }} />
          <div style={{ padding: "0 14px 14px", marginTop: -22 }}>
            <Avatar i={0} name={user?.name} src={user?.dp || null} size={48} />
            <div style={{ fontWeight: 800, fontSize: 14, marginTop: 8 }}>{user?.name || "You"}</div>
          </div>
        </div>
        <div style={card({ padding: 14 })}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Suggested</div>
          {FOLLOWERS.slice(0, 6).map((u) => (
            <div key={u.id} style={{ ...row({ gap: 8 }), marginBottom: 10, cursor: "pointer" }} onClick={() => setViewUser(u)}>
              <Avatar i={u.idx} name={u.name} size={32} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 12, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{u.name}</div>
                <div style={{ color: "var(--text2)", fontSize: 11 }}>{u.bio?.slice(0, 22) || "Developer"}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 18 }}>
        Welcome back, {user?.name}! 👋
      </h2>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 26 }}>
        {stats.map((s, i) => (
          <div key={i} style={card({ flex: "1 1 120px", textAlign: "center", padding: 18 })}>
            <div style={{ fontSize: 26, marginBottom: 5 }}>{s.icon}</div>
            <div style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, color: "var(--accent)" }}>{s.v}</div>
            <div style={{ color: "var(--text2)", fontSize: 13 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 13 }}>Recent Posts</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {posts.slice(0, 8).map((p) => (
          <PostCard key={p.id} post={p} user={user} onUserClick={() => setViewUser(FOLLOWERS[p.authorIdx % FOLLOWERS.length])} />
        ))}
      </div>
      </div>
    </div>
  );
}

