import { useState } from "react";
import AuthWrap from "../components/AuthWrap";
import EyeToggle from "../components/EyeToggle";
import { isRegistered, resetPassword } from "../data/mockAuth";
import { btn, err, fg, inp, lbl, req } from "../styles/ui";
import { isValidEmail, isValidPassword } from "../utils/validators";

export default function ForgotPage({ go }) {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [pw, setPw] = useState("");
  const [cpw, setCpw] = useState("");
  const [errs, setErrs] = useState({});
  const [sp, setSp] = useState(false);
  const [sc, setSc] = useState(false);
  const [done, setDone] = useState(false);

  function checkEmail() {
    if (!isValidEmail(email)) {
      setErrs({ email: "Enter a valid email" });
      return;
    }
    if (!isRegistered(email)) {
      setErrs({ email: "No account found with this email." });
      return;
    }
    setErrs({});
    setStep(2);
  }

  function submit() {
    const e = {};
    if (!isValidPassword(pw)) e.pw = "Min 8 chars with 1 special character";
    if (pw !== cpw) e.cpw = "Passwords do not match";
    setErrs(e);
    if (Object.keys(e).length) return;

    const res = resetPassword(email, pw);
    if (!res.ok) {
      setErrs({ email: res.error });
      setStep(1);
      return;
    }

    setDone(true);
    setTimeout(() => go("login"), 2000);
  }

  return (
    <AuthWrap title="Forgot Password" onBack={() => go("login")}>
      {done ? (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>✅</div>
          <div style={{ fontWeight: 700, fontSize: 17 }}>Password updated!</div>
          <div style={{ color: "var(--text2)", marginTop: 8, fontSize: 14 }}>Redirecting to login...</div>
        </div>
      ) : (
        <>
          <div style={fg}>
            <label style={lbl}>
              Email<span style={req}>*</span>
            </label>
            <input
              style={{ ...inp, opacity: step === 2 ? 0.6 : 1 }}
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={step === 2}
            />
            {errs.email && <div style={err}>{errs.email}</div>}
          </div>

          {step === 1 && (
            <button style={btn({ width: "100%" })} onClick={checkEmail}>
              Verify Email
            </button>
          )}

          {step === 2 && (
            <>
              <div style={fg}>
                <label style={lbl}>
                  New Password<span style={req}>*</span>
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    style={{ ...inp, paddingRight: 42 }}
                    placeholder="Enter new password"
                    type={sp ? "text" : "password"}
                    value={pw}
                    onChange={(e) => setPw(e.target.value)}
                  />
                  <EyeToggle show={sp} toggle={() => setSp((v) => !v)} />
                </div>
                {errs.pw && <div style={err}>{errs.pw}</div>}
              </div>
              <div style={fg}>
                <label style={lbl}>
                  Confirm Password<span style={req}>*</span>
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    style={{ ...inp, paddingRight: 42 }}
                    placeholder="Confirm new password"
                    type={sc ? "text" : "password"}
                    value={cpw}
                    onChange={(e) => setCpw(e.target.value)}
                  />
                  <EyeToggle show={sc} toggle={() => setSc((v) => !v)} />
                </div>
                {errs.cpw && <div style={err}>{errs.cpw}</div>}
              </div>
              <button style={btn({ width: "100%" })} onClick={submit}>
                Update Password
              </button>
            </>
          )}
        </>
      )}
    </AuthWrap>
  );
}

