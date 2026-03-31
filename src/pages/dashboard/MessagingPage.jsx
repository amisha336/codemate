import { useEffect, useRef, useState } from "react";
import Avatar from "../../components/Avatar";
import { INIT_MSGS } from "../../data/mockData";
import { apiCreateCall, apiGetDirectoryUsers, apiGetMessages, apiSendMessage, apiUpdateCallStatus } from "../../lib/api";
import { btn, inp, row } from "../../styles/ui";

function IncomingCall({ caller, type, onAccept, onReject }) {
  const [sec, setSec] = useState(30);
  useEffect(() => {
    if (sec <= 0) return onReject("no-answer");
    const t = setTimeout(() => setSec((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sec, onReject]);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.75)", zIndex: 1200, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "var(--card)", borderRadius: 16, padding: 24, textAlign: "center", width: 320 }}>
        <div style={{ fontSize: 46 }}>{type === "video" ? "📹" : "📞"}</div>
        <div style={{ fontWeight: 800, marginTop: 4 }}>Incoming {type === "video" ? "Video" : "Voice"} Call</div>
        <div style={{ color: "var(--text2)", margin: "6px 0 14px" }}>from {caller} ({sec}s)</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
          <button onClick={onAccept} style={{ width: 56, height: 56, borderRadius: "50%", border: "none", background: "var(--green)", cursor: "pointer", fontSize: 22 }}>
            ✅
          </button>
          <button onClick={() => onReject("rejected")} style={{ width: 56, height: 56, borderRadius: "50%", border: "none", background: "#ff4444", cursor: "pointer", fontSize: 22 }}>
            ❌
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MessagingPage({ user, initUser }) {
  const [users, setUsers] = useState([]);
  const [active, setActive] = useState(initUser || null);
  const [msgs, setMsgs] = useState(INIT_MSGS);
  const [input, setInput] = useState("");
  const [alert, setAlert] = useState("");
  const [callState, setCallState] = useState(null);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    apiGetDirectoryUsers()
      .then((res) => {
        const mapped = (res.users || []).map((u, idx) => ({
          id: u._id,
          idx,
          name: [u.name?.first, u.name?.last].filter(Boolean).join(" ") || "User",
          last: "",
          time: "",
          unread: false,
          profileImage: u.profileImage ? `http://localhost:5000${u.profileImage}` : null,
        }));
        setUsers(mapped);
        if (!active && mapped.length) setActive(mapped[0]);
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (initUser?.id) setActive(initUser);
  }, [initUser]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);
  useEffect(() => {
    if (!active?.id) return;
    apiGetMessages(active.id)
      .then((res) => {
        const mapped = (res.messages || []).map((m) => ({
          from: m.senderId === user?.id ? "me" : "them",
          text: m.message,
          time: new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }));
        if (mapped.length) setMsgs(mapped);
      })
      .catch(() => {});
  }, [active, user?.id]);
  useEffect(() => {
    if (callState?.phase !== "active" || !localVideoRef.current) return;
    const mediaConfig = callState.type === "video" ? { audio: true, video: true } : { audio: true };
    navigator.mediaDevices
      ?.getUserMedia(mediaConfig)
      .then((stream) => {
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = stream;
      })
      .catch(() => {});
    return () => {
      if (localVideoRef.current?.srcObject) {
        localVideoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      }
      if (remoteVideoRef.current?.srcObject) {
        remoteVideoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      }
    };
  }, [callState]);

  async function send() {
    if (!input.trim() || !active?.id) return;
    const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMsgs((m) => [...m, { from: "me", text: input, time: t }]);
    apiSendMessage({ receiverId: active.id, message: input }).catch(() => {});
    setInput("");
  }

  function callUser(type) {
    if (!active?.id) return;
    setCallState({ phase: "calling", type, peer: active.name, id: null });
    setAlert("Calling " + active.name + "...");
    apiCreateCall({ receiverId: active.id, type })
      .then((res) => {
        setCallState((s) => (s ? { ...s, id: res.call?._id || null } : null));
      })
      .catch(() => {});
    setTimeout(() => setCallState((s) => (s ? { ...s, phase: "incoming" } : null)), 1000);
  }
  function rejectCall(reason) {
    if (callState?.id) apiUpdateCallStatus(callState.id, reason === "rejected" ? "rejected" : "not_answered").catch(() => {});
    setCallState(null);
    setAlert(reason === "rejected" ? "Rejected" : "Not Answered");
    setMsgs((m) => [...m, { from: "system", text: reason === "rejected" ? "📵 Rejected" : "📵 Not Answered", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    setTimeout(() => setAlert(""), 1800);
  }
  function acceptCall() {
    if (callState?.id) apiUpdateCallStatus(callState.id, "answered").catch(() => {});
    setCallState((s) => (s ? { ...s, phase: "active" } : null));
    setAlert("Answered");
  }

  return (
    <div style={{ height: "calc(100vh - 60px)", padding: 14, display: "flex", gap: 12, maxWidth: 1200, margin: "0 auto" }}>
      {callState?.phase === "incoming" && <IncomingCall caller={callState.peer} type={callState.type} onAccept={acceptCall} onReject={rejectCall} />}
      <div
        style={{
          width: 250,
          flexShrink: 0,
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ padding: "13px 15px", borderBottom: "1px solid var(--border)", fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 16 }}>
          Messages
        </div>
        <div style={{ overflowY: "auto", flex: 1 }}>
          {users.map((u) => (
            <div
              key={u.id}
              onClick={() => setActive(u)}
              style={{
                display: "flex",
                gap: 9,
                alignItems: "center",
                padding: "11px 13px",
                cursor: "pointer",
                background: active?.id === u.id ? "rgba(108,99,255,.1)" : "transparent",
                borderLeft: "3px solid " + (active?.id === u.id ? "var(--accent)" : "transparent"),
              }}
            >
              <div style={{ position: "relative" }}>
                <Avatar i={u.idx} size={36} name={u.name} src={u.profileImage} />
                {u.unread && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: 8,
                      height: 8,
                      background: "var(--green)",
                      borderRadius: "50%",
                      border: "2px solid var(--card)",
                    }}
                  />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div>
                <div style={{ color: "var(--text2)", fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.last}</div>
              </div>
              <div style={{ color: "var(--text2)", fontSize: 10 }}>{u.time}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={row({ justifyContent: "space-between", padding: "11px 16px", borderBottom: "1px solid var(--border)" })}>
          <div style={row({ gap: 10 })}>
            <Avatar i={active?.idx || 0} name={active?.name || "User"} src={active?.profileImage} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{active?.name || "Select user"}</div>
              <div style={{ color: "var(--green)", fontSize: 11 }}>● Online</div>
            </div>
          </div>
          <div style={row({ gap: 7 })}>
            <button onClick={() => callUser("voice")} disabled={!active?.id} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 11px", cursor: "pointer", fontSize: 17, opacity: active?.id ? 1 : 0.5 }}>
              📞
            </button>
            <button onClick={() => callUser("video")} disabled={!active?.id} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 11px", cursor: "pointer", fontSize: 17, opacity: active?.id ? 1 : 0.5 }}>
              📹
            </button>
          </div>
        </div>
        {alert && <div style={{ background: "var(--accent)", color: "#fff", padding: "7px 14px", fontSize: 12, textAlign: "center", fontWeight: 700 }}>{alert}</div>}
        <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 9 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : m.from === "them" ? "flex-start" : "center" }}>
              {m.from === "system" ? (
                <div style={{ color: "var(--text2)", fontSize: 12 }}>{m.text}</div>
              ) : (
              <div
                style={{
                  background: m.from === "me" ? "var(--accent)" : "var(--bg3)",
                  color: m.from === "me" ? "#fff" : "var(--text)",
                  borderRadius: m.from === "me" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                  padding: "8px 13px",
                  maxWidth: "70%",
                  fontSize: 14,
                  lineHeight: 1.5,
                }}
              >
                {m.text}
                <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2, textAlign: "right" }}>{m.time}</div>
              </div>
              )}
            </div>
          ))}
          {callState?.phase === "active" && (
            <div style={{ border: "1px solid var(--border)", borderRadius: 12, padding: 10, maxWidth: 280 }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{callState.type === "video" ? "Video" : "Voice"} call active</div>
              {callState.type === "video" && (
                <div style={{ display: "grid", gap: 6 }}>
                  <video ref={localVideoRef} autoPlay muted playsInline style={{ width: "100%", borderRadius: 8, maxHeight: 170, objectFit: "cover" }} />
                  <video autoPlay muted playsInline style={{ width: "100%", borderRadius: 8, maxHeight: 170, objectFit: "cover", opacity: 0.85 }} ref={remoteVideoRef} />
                </div>
              )}
              {callState.type === "voice" && <audio ref={localVideoRef} autoPlay controls style={{ width: "100%" }} />}
              <button style={{ marginTop: 8, background: "#ff4444", color: "#fff", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer" }} onClick={() => { if (callState?.id) apiUpdateCallStatus(callState.id, "ended").catch(() => {}); setCallState(null); setAlert(""); }}>
                End Call
              </button>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div style={row({ gap: 7, padding: "11px 14px", borderTop: "1px solid var(--border)" })}>
          {[
            ["📎", "*", "file"],
            ["🖼️", "image/*", "img"],
            ["🎵", "audio/*", "audio"],
            ["📦", ".zip,.rar", "zip"],
          ].map(([icon, accept, label]) => (
            <label key={label} title={"Upload " + label} style={{ cursor: "pointer", fontSize: 19, color: "var(--text2)" }}>
              {icon}
              <input type="file" accept={accept} style={{ display: "none" }} onChange={() => window.alert(label + " file selected!")} />
            </label>
          ))}
          <input
            style={{ ...inp, flex: 1 }}
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button style={btn({ padding: "9px 16px" })} onClick={send}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

