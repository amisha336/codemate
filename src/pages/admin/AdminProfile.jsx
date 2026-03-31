import { useState } from "react";
import { btn, card, fg, inp, lbl, req } from "../../styles/ui";

export default function AdminProfile() {
  const [form, setForm] = useState({
    firstName: "Admin",
    lastName: "User",
    contactNumber: "",
    dob: "1990-01-01",
    gender: "male",
    country: "India",
    state: "Gujarat",
    city: "Ahmedabad",
  });

  return (
    <div style={{ padding: "26px 20px", maxWidth: 720, margin: "0 auto" }}>
      <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Admin Profile</h2>
      <div style={card()}>
        <div style={{ display: "grid", gap: 8 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ ...fg, flex: 1 }}>
              <label style={lbl}>First Name<span style={req}>*</span></label>
              <input style={inp} value={form.firstName} onChange={(e) => setForm((v) => ({ ...v, firstName: e.target.value }))} />
            </div>
            <div style={{ ...fg, flex: 1 }}>
              <label style={lbl}>Last Name<span style={req}>*</span></label>
              <input style={inp} value={form.lastName} onChange={(e) => setForm((v) => ({ ...v, lastName: e.target.value }))} />
            </div>
          </div>
          <div style={{ ...fg }}>
            <label style={lbl}>Contact Number<span style={req}>*</span></label>
            <input style={inp} value={form.contactNumber} onChange={(e) => setForm((v) => ({ ...v, contactNumber: e.target.value }))} />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ ...fg, flex: 1 }}>
              <label style={lbl}>DOB<span style={req}>*</span></label>
              <input style={inp} type="date" value={form.dob} onChange={(e) => setForm((v) => ({ ...v, dob: e.target.value }))} />
            </div>
            <div style={{ ...fg, flex: 1 }}>
              <label style={lbl}>Gender<span style={req}>*</span></label>
              <select style={inp} value={form.gender} onChange={(e) => setForm((v) => ({ ...v, gender: e.target.value }))}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ ...fg, flex: 1 }}>
              <label style={lbl}>Country<span style={req}>*</span></label>
              <input style={inp} value={form.country} onChange={(e) => setForm((v) => ({ ...v, country: e.target.value }))} />
            </div>
            <div style={{ ...fg, flex: 1 }}>
              <label style={lbl}>State<span style={req}>*</span></label>
              <input style={inp} value={form.state} onChange={(e) => setForm((v) => ({ ...v, state: e.target.value }))} />
            </div>
          </div>
          <div style={{ ...fg }}>
            <label style={lbl}>City<span style={req}>*</span></label>
            <input style={inp} value={form.city} onChange={(e) => setForm((v) => ({ ...v, city: e.target.value }))} />
          </div>
          <button style={btn({ width: "100%" })}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}
