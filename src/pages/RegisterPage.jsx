import { useState } from "react";
import AuthWrap from "../components/AuthWrap";
import EyeToggle from "../components/EyeToggle";
import { registerUser } from "../data/mockAuth";
import { apiRegister } from "../lib/api";
import { btn, err, fg, inp, lbl, req } from "../styles/ui";
import { isValidEmail, isValidPassword } from "../utils/validators";

export default function RegisterPage({ go }) {
  const [f, sf] = useState({ name: "", email: "", pw: "", cpw: "" });
  const [e, se] = useState({});
  const [sp, setSp] = useState(false);
  const [sc, setSc] = useState(false);

  async function submit() {
    const errs = {};
    if (!f.name.trim()) errs.name = "Name is required";
    if (!isValidEmail(f.email)) errs.email = "Enter a valid email";
    if (!isValidPassword(f.pw)) errs.pw = "Min 8 chars with 1 special character (!@#$%^&*)";
    if (f.cpw !== f.pw) errs.cpw = "Passwords do not match";
    se(errs);
    if (Object.keys(errs).length) return;

    try {
      const [firstName, ...rest] = f.name.trim().split(" ");
      await apiRegister({
        firstName,
        lastName: rest.join(" ") || "User",
        email: f.email,
        password: f.pw,
        contactNumber: "0000000000",
        gender: "other",
        dob: "2000-01-01",
        country: "India",
        state: "Gujarat",
        city: "Ahmedabad",
      });
      go("login");
    } catch {
      const res = registerUser({ name: f.name, email: f.email, password: f.pw });
      if (!res.ok) {
        se({ email: res.error });
        return;
      }
      go("login");
    }
  }

  return (
    <AuthWrap title="Create Account" sub="Join CodeMate and start your journey!" onBack={() => go("home")}>
      <div style={fg}>
        <label style={lbl}>
          Name<span style={req}>*</span>
        </label>
        <input style={inp} placeholder="Enter your name" value={f.name} onChange={(ev) => sf({ ...f, name: ev.target.value })} />
        {e.name && <div style={err}>{e.name}</div>}
      </div>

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
            placeholder="Create a password"
            type={sp ? "text" : "password"}
            value={f.pw}
            onChange={(ev) => sf({ ...f, pw: ev.target.value })}
          />
          <EyeToggle show={sp} toggle={() => setSp((v) => !v)} />
        </div>
        {e.pw && <div style={err}>{e.pw}</div>}
      </div>

      <div style={fg}>
        <label style={lbl}>
          Confirm Password<span style={req}>*</span>
        </label>
        <div style={{ position: "relative" }}>
          <input
            style={{ ...inp, paddingRight: 42 }}
            placeholder="Confirm your password"
            type={sc ? "text" : "password"}
            value={f.cpw}
            onChange={(ev) => sf({ ...f, cpw: ev.target.value })}
          />
          <EyeToggle show={sc} toggle={() => setSc((v) => !v)} />
        </div>
        {e.cpw && <div style={err}>{e.cpw}</div>}
      </div>

      <button style={btn({ width: "100%", marginBottom: 13 })} onClick={submit}>
        Create Account
      </button>
      <div style={{ textAlign: "center", color: "var(--text2)", fontSize: 13 }}>
        Already have an account?{" "}
        <span onClick={() => go("login")} style={{ color: "var(--accent)", fontWeight: 600, cursor: "pointer" }}>
          Login
        </span>
      </div>
    </AuthWrap>
  );
}

