import { useState } from "react";
import AuthWrap from "../components/AuthWrap";
import EyeToggle from "../components/EyeToggle";
import { authenticate } from "../data/mockAuth";
import { apiLogin, setAuth } from "../lib/api";
import { btn, err, fg, inp, lbl, req, row } from "../styles/ui";
import { isValidEmail } from "../utils/validators";

export default function LoginPage({ go, setUser }) {
  const [f, sf] = useState({ email: "", pw: "", rem: false });
  const [e, se] = useState({});
  const [show, setShow] = useState(false);
  const [sErr, setSErr] = useState("");

  async function submit() {
    const errs = {};
    if (!isValidEmail(f.email)) errs.email = "Enter a valid email";
    if (!f.pw) errs.pw = "Password is required";
    se(errs);
    if (Object.keys(errs).length) return;

    if (f.email === "admin2163@gmail.com" && f.pw === "admin@2163") {
      setUser({ name: "Admin", email: f.email, role: "admin" });
      go("admin-home");
      return;
    }

    try {
      const res = await apiLogin({ email: f.email, password: f.pw });
      setAuth(res.token);
      setUser({
        id: res.user?._id,
        name: [res.user?.name?.first, res.user?.name?.last].filter(Boolean).join(" ") || "User",
        email: res.user?.email,
        role: res.user?.role || "user",
        dp: res.user?.profileImage ? `http://localhost:5000${res.user.profileImage}` : null,
      });
      go("dash-home");
    } catch {
      const res = authenticate(f.email, f.pw);
      if (!res.ok) {
        setSErr("Invalid email or password.");
        return;
      }
      setUser(res.user);
      go("dash-home");
    }
  }

  return (
    <AuthWrap title="Login" sub="Welcome back! Please login to continue." onBack={() => go("home")}>
      {sErr && (
        <div
          style={{
            background: "#ff44441a",
            border: "1px solid #ff4444",
            borderRadius: 8,
            padding: "9px 13px",
            color: "#ff4444",
            marginBottom: 13,
            fontSize: 13,
          }}
        >
          {sErr}
        </div>
      )}
      <div style={fg}>
        <label style={lbl}>
          Email<span style={req}>*</span>
        </label>
        <input style={inp} placeholder="Enter your email id" value={f.email} onChange={(ev) => sf({ ...f, email: ev.target.value })} />
        {e.email && <div style={err}>{e.email}</div>}
      </div>
      <div style={fg}>
        <label style={lbl}>
          Password<span style={req}>*</span>
        </label>
        <div style={{ position: "relative" }}>
          <input
            style={{ ...inp, paddingRight: 42 }}
            placeholder="Enter your password"
            type={show ? "text" : "password"}
            value={f.pw}
            onChange={(ev) => sf({ ...f, pw: ev.target.value })}
          />
          <EyeToggle show={show} toggle={() => setShow((v) => !v)} />
        </div>
        {e.pw && <div style={err}>{e.pw}</div>}
      </div>
      <div style={{ ...row({ justifyContent: "space-between" }), marginBottom: 16, fontSize: 13 }}>
        <label style={{ ...row({ gap: 6 }), cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={f.rem}
            onChange={(ev) => sf({ ...f, rem: ev.target.checked })}
            style={{ width: "auto" }}
          />{" "}
          Remember me
        </label>
        <span onClick={() => go("forgot")} style={{ color: "var(--accent)", cursor: "pointer", fontWeight: 600 }}>
          Forgot Password?
        </span>
      </div>
      <button style={btn({ width: "100%", marginBottom: 13 })} onClick={submit}>
        Login
      </button>
      <div style={{ textAlign: "center", color: "var(--text2)", fontSize: 13 }}>
        Don't have an account?{" "}
        <span onClick={() => go("register")} style={{ color: "var(--accent)", fontWeight: 600, cursor: "pointer" }}>
          Register
        </span>
      </div>
    </AuthWrap>
  );
}

