import { useEffect, useMemo, useState } from "react";
import Avatar from "../../components/Avatar";
import FormField from "../../components/ui/FormField";
import { Modal, ModalHeader } from "../../components/ui/Modal";
import Toast from "../../components/ui/Toast";
import { apiChangePassword, apiCreateCertificate, apiDeleteCertificate, apiGetUser, apiUpdateProfile } from "../../lib/api";
import { btn, card, inp, row } from "../../styles/ui";

export default function ProfilePage({ user, setUser }) {
  const COUNTRY_CODES = useMemo(() => ["+91 IN", "+1 US", "+44 UK", "+1 CA", "+61 AU", "+49 DE", "+65 SG", "+971 UAE"], []);
  const ROLES = useMemo(() => ["Developer", "Designer", "Tester", "Full Stack Developer", "Frontend Developer", "Backend Developer", "Data Analyst", "Cyber Security", "AI Engineer", "Other"], []);

  const [prof, setProf] = useState({
    firstName: (user?.name || "Demo User").split(" ")[0],
    lastName: (user?.name || "Demo User").split(" ")[1] || "",
    email: user?.email || "demo@example.com",
    dob: "1999-01-15",
    gender: "other",
    countryCode: "+91 IN",
    contact: "",
    country: "India",
    state: "Gujarat",
    city: "Ahmedabad",
    startDate: "",
    endDate: "",
    bio: "Passionate full-stack developer.",
    role: "developer",
    skills: ["React", "Node.js", "MongoDB"],
    certs: [],
    dp: null,
  });

  const [editing, setEditing] = useState(false);
  const [tmp, setTmp] = useState(null);
  const [ns, setNs] = useState("");
  const [bigCert, setBigCert] = useState(null);
  const [formErr, setFormErr] = useState({});

  const [toast, setToast] = useState("");
  const [toastTone, setToastTone] = useState("success");

  const [showCPw, setShowCPw] = useState(false);
  const [pwDone, setPwDone] = useState(false);
  const [pwF, setPwF] = useState({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
  const [pwE, setPwE] = useState({});

  useEffect(() => {
    if (!user?.id) return;
    apiGetUser(user.id)
      .then((res) => {
        const u = res.user;
        setProf((p) => ({
          ...p,
          firstName: u?.name?.first || p.firstName,
          lastName: u?.name?.last || p.lastName,
          email: u?.email || p.email,
          dob: u?.dob ? new Date(u.dob).toISOString().slice(0, 10) : p.dob,
          gender: u?.gender || p.gender,
          role: u?.role || p.role,
          contact: u?.contactNumber || p.contact,
          country: u?.country || p.country,
          state: u?.state || p.state,
          city: u?.city || p.city,
          startDate: u?.startDate ? new Date(u.startDate).toISOString().slice(0, 10) : p.startDate,
          endDate: u?.endDate ? new Date(u.endDate).toISOString().slice(0, 10) : p.endDate,
          dp: u?.profileImage ? `http://localhost:5000${u.profileImage}` : p.dp,
          certs: (res.certificates || []).map((c) => ({ id: c._id, name: c.title, url: `http://localhost:5000${c.image}` })),
        }));
      })
      .catch(() => {});
  }, [user?.id]);

  function openEdit() {
    setTmp({ ...prof, skills: [...(prof.skills || [])], certs: [...(prof.certs || [])] });
    setEditing(true);
  }

  function addSkill() {
    const v = ns.trim();
    if (!v || !tmp) return;
    if ((tmp.skills || []).includes(v)) return setNs("");
    setTmp((p) => ({ ...p, skills: [...(p.skills || []), v] }));
    setNs("");
  }

  async function saveProfile() {
    const nextErr = {};
    ["firstName", "lastName", "contact", "dob", "gender", "role", "country", "state", "city", "startDate"].forEach((k) => {
      if (!tmp?.[k]?.toString().trim()) nextErr[k] = "Required";
    });
    setFormErr(nextErr);
    if (Object.keys(nextErr).length) return;

    setProf(tmp);
    if (setUser) setUser((u) => ({ ...u, name: `${tmp.firstName} ${tmp.lastName}`, dp: tmp.dp }));

    if (user?.id) {
      const fd = new FormData();
      fd.append("firstName", tmp.firstName);
      fd.append("lastName", tmp.lastName);
      fd.append("contactNumber", tmp.contact);
      fd.append("dob", tmp.dob);
      fd.append("gender", tmp.gender);
      fd.append("role", tmp.role);
      fd.append("country", tmp.country);
      fd.append("state", tmp.state);
      fd.append("city", tmp.city);
      fd.append("startDate", tmp.startDate);
      if (tmp.endDate) fd.append("endDate", tmp.endDate);
      fd.append("skills", JSON.stringify(tmp.skills || []));
      if (tmp.file) fd.append("profileImage", tmp.file);
      apiUpdateProfile(user.id, fd).catch(() => {});
    }

    setEditing(false);
    setToastTone("success");
    setToast("Profile saved");
  }

  async function changePw() {
    const errs = {};
    if (!pwF.currentPassword) errs.currentPassword = "Current password required";
    if (!pwF.newPassword || pwF.newPassword.length < 8 || !/[!@#$%^&*]/.test(pwF.newPassword)) errs.newPassword = "Min 8 chars + special char (!@#$%^&*)";
    if (pwF.confirmNewPassword !== pwF.newPassword) errs.confirmNewPassword = "Passwords do not match";
    setPwE(errs);
    if (Object.keys(errs).length) return;
    try {
      await apiChangePassword({ currentPassword: pwF.currentPassword, newPassword: pwF.newPassword });
      setPwDone(true);
      setPwF({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
      setToastTone("success");
      setToast("Password updated");
      setTimeout(() => {
        setPwDone(false);
        setShowCPw(false);
      }, 1200);
    } catch {
      setToastTone("error");
      setToast("Password update failed");
    }
  }

  async function uploadCertificate(file) {
    if (!file || !user?.id) return;
    try {
      const fd = new FormData();
      fd.append("title", file.name);
      fd.append("image", file);
      fd.append("userId", user.id);
      const res = await apiCreateCertificate(fd);
      const c = res.certificate;
      if (!c) return;
      const next = { id: c._id, name: c.title, url: `http://localhost:5000${c.image}` };
      setProf((p) => ({ ...p, certs: [next, ...(p.certs || [])] }));
      setTmp((t) => (t ? { ...t, certs: [next, ...(t.certs || [])] } : t));
      setToastTone("success");
      setToast("Certificate uploaded");
    } catch {
      setToastTone("error");
      setToast("Certificate upload failed");
    }
  }

  async function removeCertificate(id) {
    if (!id) return;
    try {
      await apiDeleteCertificate(id);
      setProf((p) => ({ ...p, certs: (p.certs || []).filter((c) => c.id !== id) }));
      setTmp((t) => (t ? { ...t, certs: (t.certs || []).filter((c) => c.id !== id) } : t));
      setToastTone("success");
      setToast("Certificate removed");
    } catch {
      setToastTone("error");
      setToast("Remove failed");
    }
  }

  return (
    <div style={{ padding: "26px 20px", maxWidth: 840, margin: "0 auto" }}>
      {toast && <Toast msg={toast} tone={toastTone} onDone={() => setToast("")} />}

      {bigCert && (
        <div
          onClick={() => setBigCert(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.88)", zIndex: 1300, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        >
          <img src={bigCert} style={{ maxWidth: "90%", maxHeight: "90vh", borderRadius: 12 }} alt="cert" />
        </div>
      )}

      <div style={card({ marginBottom: 18, position: "relative", overflow: "hidden" })}>
        <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 8, zIndex: 2 }}>
          <button onClick={() => setShowCPw(true)} style={{ background: "transparent", border: "2px solid var(--accent)", color: "var(--accent)", borderRadius: 10, padding: "6px 14px", cursor: "pointer", fontSize: 12.5, fontWeight: 700 }}>
            🔒 Password
          </button>
          <button onClick={openEdit} style={{ background: "transparent", border: "2px solid var(--accent)", color: "var(--accent)", borderRadius: 10, padding: "6px 14px", cursor: "pointer", fontSize: 12.5, fontWeight: 700 }}>
            ✏️ Edit
          </button>
        </div>

        <div style={{ background: "linear-gradient(135deg,var(--accent),#a29bfe)", height: 110, margin: -22 }} />

        <div style={{ marginTop: -46 }}>
          <div style={row({ gap: 18, flexWrap: "wrap" })}>
            <div style={{ width: 84, height: 84, borderRadius: "50%", overflow: "hidden", border: "4px solid var(--card)", background: "var(--bg3)", flexShrink: 0 }}>
              {prof.dp ? <img src={prof.dp} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="dp" /> : <Avatar i={0} size={84} />}
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 22, fontWeight: 800 }}>
                {prof.firstName} {prof.lastName}
              </h2>
              <div style={{ color: "var(--text2)", marginBottom: 5, fontSize: 14 }}>{prof.email}</div>
              <div style={{ color: "var(--text2)", marginBottom: 5, fontSize: 14 }}>
                📞 {prof.countryCode} {prof.contact || "Not added"}
              </div>
              <div style={{ color: "var(--text2)", marginBottom: 5, fontSize: 14 }}>
                📍 {prof.city}, {prof.state}, {prof.country}
              </div>
              <div style={{ color: "var(--text2)", fontSize: 13, marginBottom: 9 }}>{prof.bio}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {(prof.skills || []).map((s) => (
                  <span key={s} style={{ background: "rgba(108,99,255,.12)", color: "var(--accent)", borderRadius: 6, padding: "2px 9px", fontSize: 12, fontWeight: 700 }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={row({ gap: 20, marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--border)", flexWrap: "wrap" })}>
            {[
              ["247", "Followers"],
              ["18", "Posts"],
              [prof.certs.length, "Certificates"],
            ].map(([v, l]) => (
              <div key={l}>
                <span style={{ fontWeight: 800, fontSize: 17 }}>{v}</span>
                <span style={{ color: "var(--text2)", marginLeft: 5, fontSize: 12 }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {prof.certs.length > 0 && (
        <div style={card({ marginBottom: 18 })}>
          <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 13 }}>📜 Certificates</h3>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {prof.certs.map((c) => (
              <div key={c.id || c.url} onClick={() => setBigCert(c.url)} style={{ cursor: "pointer", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden", width: 130 }}>
                <img src={c.url} style={{ width: "100%", height: 76, objectFit: "cover", display: "block" }} alt={c.name} />
                <div style={{ padding: "5px 8px", fontSize: 11.5, color: "var(--text2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showCPw && (
        <Modal
          maxW={480}
          onClose={() => {
            setShowCPw(false);
            setPwE({});
            setPwDone(false);
          }}
        >
          <ModalHeader
            title="🔒 Change Password"
            onClose={() => {
              setShowCPw(false);
              setPwE({});
              setPwDone(false);
            }}
          />
          <div style={{ padding: "14px 22px 22px" }}>
            {pwDone ? (
              <div style={{ textAlign: "center", padding: "18px 0" }}>
                <div style={{ fontSize: 40, marginBottom: 10 }}>✅</div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>Password updated!</div>
              </div>
            ) : (
              <>
                <FormField label="Current Password" req err={pwE.currentPassword}>
                  <input style={inp} type="password" value={pwF.currentPassword} onChange={(e) => setPwF((v) => ({ ...v, currentPassword: e.target.value }))} />
                </FormField>
                <FormField label="New Password" req err={pwE.newPassword}>
                  <input style={inp} type="password" value={pwF.newPassword} onChange={(e) => setPwF((v) => ({ ...v, newPassword: e.target.value }))} />
                </FormField>
                <FormField label="Confirm New Password" req err={pwE.confirmNewPassword}>
                  <input style={inp} type="password" value={pwF.confirmNewPassword} onChange={(e) => setPwF((v) => ({ ...v, confirmNewPassword: e.target.value }))} />
                </FormField>
                <button style={btn({ width: "100%" })} onClick={changePw}>
                  Update Password
                </button>
              </>
            )}
          </div>
        </Modal>
      )}

      {editing && tmp && (
        <Modal maxW={540} onClose={() => setEditing(false)}>
          <ModalHeader title="✏️ Edit Profile" onClose={() => setEditing(false)} />
          <div style={{ padding: "14px 22px 22px", maxHeight: "80vh", overflowY: "auto" }}>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <label style={{ cursor: "pointer", display: "inline-block" }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", border: "3px solid var(--accent)", overflow: "hidden", background: "var(--bg3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: "#fff", margin: "0 auto 6px" }}>
                  {tmp.dp ? <img src={tmp.dp} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="dp" /> : "📷"}
                </div>
                <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 800 }}>Upload Photo</div>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setTmp((v) => ({ ...v, dp: URL.createObjectURL(f), file: f }));
                  }}
                />
              </label>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1 }}>
                <FormField label="First Name" req err={formErr.firstName}>
                  <input style={inp} value={tmp.firstName} onChange={(e) => setTmp((v) => ({ ...v, firstName: e.target.value }))} />
                </FormField>
              </div>
              <div style={{ flex: 1 }}>
                <FormField label="Last Name" req err={formErr.lastName}>
                  <input style={inp} value={tmp.lastName} onChange={(e) => setTmp((v) => ({ ...v, lastName: e.target.value }))} />
                </FormField>
              </div>
            </div>

            <FormField label="Contact Number" req err={formErr.contact}>
              <div style={{ display: "flex", gap: 8 }}>
                <select style={{ ...inp, width: 120, flexShrink: 0, paddingRight: 8 }} value={tmp.countryCode || prof.countryCode} onChange={(e) => setTmp((v) => ({ ...v, countryCode: e.target.value }))}>
                  {COUNTRY_CODES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input style={inp} value={tmp.contact} onChange={(e) => setTmp((v) => ({ ...v, contact: e.target.value }))} />
              </div>
            </FormField>

            <FormField label="Date of Birth" req err={formErr.dob}>
              <input style={inp} type="date" value={tmp.dob} onChange={(e) => setTmp((v) => ({ ...v, dob: e.target.value }))} />
            </FormField>

            <FormField label="Gender" req err={formErr.gender}>
              <select style={inp} value={tmp.gender} onChange={(e) => setTmp((v) => ({ ...v, gender: e.target.value }))}>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </FormField>

            <FormField label="Role" req err={formErr.role}>
              <select style={inp} value={tmp.role} onChange={(e) => setTmp((v) => ({ ...v, role: e.target.value }))}>
                <option value="">Select role</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Country" req err={formErr.country}>
              <input style={inp} value={tmp.country} onChange={(e) => setTmp((v) => ({ ...v, country: e.target.value }))} />
            </FormField>

            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1 }}>
                <FormField label="State" req err={formErr.state}>
                  <input style={inp} value={tmp.state} onChange={(e) => setTmp((v) => ({ ...v, state: e.target.value }))} />
                </FormField>
              </div>
              <div style={{ flex: 1 }}>
                <FormField label="City" req err={formErr.city}>
                  <input style={inp} value={tmp.city} onChange={(e) => setTmp((v) => ({ ...v, city: e.target.value }))} />
                </FormField>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1 }}>
                <FormField label="Start Date" req err={formErr.startDate}>
                  <input style={inp} type="date" value={tmp.startDate || ""} onChange={(e) => setTmp((v) => ({ ...v, startDate: e.target.value }))} />
                </FormField>
              </div>
              <div style={{ flex: 1 }}>
                <FormField label="End Date (optional)">
                  <input style={inp} type="date" value={tmp.endDate || ""} onChange={(e) => setTmp((v) => ({ ...v, endDate: e.target.value }))} />
                </FormField>
              </div>
            </div>

            <FormField label="Bio">
              <textarea style={{ ...inp, resize: "vertical" }} rows={3} value={tmp.bio} onChange={(e) => setTmp((v) => ({ ...v, bio: e.target.value }))} />
            </FormField>

            <FormField label="Skills">
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                {(tmp.skills || []).map((s) => (
                  <span key={s} style={{ background: "rgba(108,99,255,.12)", color: "var(--accent)", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 800 }}>
                    {s}{" "}
                    <button onClick={() => setTmp((v) => ({ ...v, skills: v.skills.filter((x) => x !== s) }))} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--accent)", fontSize: 12 }}>
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div style={row({ gap: 8 })}>
                <input style={inp} placeholder="Add skill..." value={ns} onChange={(e) => setNs(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ns.trim() && addSkill()} />
                <button style={btn({ padding: "9px 13px", flexShrink: 0 })} onClick={addSkill}>
                  Add
                </button>
              </div>
            </FormField>

            <FormField label="Upload Certificates">
              <label style={{ display: "block", border: "2px dashed var(--border)", borderRadius: 10, overflow: "hidden", cursor: "pointer", position: "relative", minHeight: 80, background: "var(--bg3)" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 18, color: "var(--text2)", fontSize: 13, gap: 4 }}>
                  <span style={{ fontSize: 24 }}>🎓</span>
                  <span>Click to upload certificate image</span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  style={{ opacity: 0, position: "absolute", inset: 0, cursor: "pointer" }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadCertificate(f);
                    e.target.value = "";
                  }}
                />
              </label>

              {(tmp.certs || []).length > 0 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                  {tmp.certs.map((c) => (
                    <div key={c.id || c.url} style={{ position: "relative", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", width: 90 }}>
                      <img src={c.url} style={{ width: "100%", height: 68, objectFit: "cover", display: "block" }} alt={c.name} />
                      <div style={{ padding: "3px 6px", fontSize: 10, color: "var(--text2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                      {c.id && (
                        <button onClick={() => removeCertificate(c.id)} style={{ position: "absolute", top: 2, right: 2, background: "#ff4444", color: "#fff", border: "none", borderRadius: "50%", width: 18, height: 18, cursor: "pointer", fontSize: 11 }}>
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </FormField>

            <button style={btn({ width: "100%" })} onClick={saveProfile}>
              Save Changes
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

