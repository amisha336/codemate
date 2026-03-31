import { useMemo, useState } from "react";
import Avatar from "../../components/Avatar";
import { FOLLOWERS } from "../../data/mockData";
import { btn, card, inp, row } from "../../styles/ui";

export default function AdminMessages({ setNotifs }) {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(null);
  const [input, setInput] = useState("");
  const [chats, setChats] = useState({});

  const users = useMemo(
    () => FOLLOWERS.filter((u) => u.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  function send() {
    if (!active || !input.trim()) return;
    const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setChats((c) => ({
      ...c,
      [active.id]: [...(c[active.id] || []), { from: "admin", text: input.trim(), time: t }],
    }));
    setNotifs?.((ns) => [
      {
        id: Date.now(),
        ui: active.idx || 0,
        user: "Admin",
        action: "sent you a message",
        detail: input.trim().slice(0, 24),
        time: "just now",
        read: false,
      },
      ...ns,
    ]);
    setInput("");
  }

  return (
    <div style={{ padding: "26px 20px", maxWidth: 1100, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Admin Messages</h2>
      <div style={{ display: "flex", gap: 12, height: "calc(100vh - 180px)" }}>
        <div style={{ ...card({ width: 280, padding: 0 }), display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: 12, borderBottom: "1px solid var(--border)" }}>
            <input style={inp} placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div style={{ overflowY: "auto", flex: 1 }}>
            {users.map((u) => (
              <div
                key={u.id}
                onClick={() => setActive(u)}
                style={{
                  ...row({ gap: 9 }),
                  padding: "10px 12px",
                  cursor: "pointer",
                  background: active?.id === u.id ? "rgba(108,99,255,.08)" : "transparent",
                }}
              >
                <Avatar i={u.idx || u.id} name={u.name} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{u.name}</div>
                  <div style={{ color: "var(--text2)", fontSize: 11 }}>{u.bio || "User"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...card({ flex: 1, padding: 0 }), display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {active ? (
            <>
              <div style={{ ...row({ gap: 10 }), padding: 12, borderBottom: "1px solid var(--border)" }}>
                <Avatar i={active.idx || active.id} name={active.name} />
                <div style={{ fontWeight: 700 }}>{active.name}</div>
              </div>
              <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
                {(chats[active.id] || []).map((m, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
                    <div style={{ background: "var(--accent)", color: "#fff", borderRadius: 12, padding: "8px 12px", maxWidth: "70%" }}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ ...row({ gap: 8 }), padding: 12, borderTop: "1px solid var(--border)" }}>
                <input style={{ ...inp, flex: 1 }} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
                <button style={btn({ padding: "10px 14px" })} onClick={send}>
                  Send
                </button>
              </div>
            </>
          ) : (
            <div style={{ margin: "auto", color: "var(--text2)" }}>Select a user to start messaging</div>
          )}
        </div>
      </div>
    </div>
  );
}
