import { useEffect, useState } from "react";
import Avatar from "../components/Avatar";
import { REVIEWS, SLIDES } from "../data/mockData";
import { btn, card, row } from "../styles/ui";

export default function HomePage({ go, scrollTo, onScrollDone }) {
  const [slide, setSlide] = useState(0);
  const [rSlide, setRSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 3000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setRSlide((s) => (s + 1) % 3), 3000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (scrollTo === "about") {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
      onScrollDone?.();
    }
  }, [scrollTo, onScrollDone]);

  const cur = SLIDES[slide];
  const how = [
    { icon: "📝", t: "Create Profile", d: "Build your developer profile with skills and projects." },
    { icon: "🔗", t: "Connect", d: "Follow developers and build your professional network." },
    { icon: "📤", t: "Share Work", d: "Post your projects, articles, and achievements." },
    { icon: "🎓", t: "Get Certified", d: "Earn verified certificates through our platform." },
    { icon: "🚀", t: "Grow Career", d: "Land opportunities through your network." },
  ];
  const why = [
    { icon: "🌐", t: "Global Network", d: "Connect with developers from 50+ countries worldwide." },
    { icon: "🏆", t: "Earn Certificates", d: "Get verified certificates recognized by top companies." },
    { icon: "💬", t: "Real-time Chat", d: "Collaborate instantly with integrated messaging." },
    { icon: "📊", t: "Track Progress", d: "Monitor your growth with detailed analytics." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <section
        style={{
          background: cur.bg,
          minHeight: 340,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "56px 20px",
          textAlign: "center",
          transition: "background .8s",
        }}
      >
        <div className="fu" key={slide} style={{ color: "#fff", maxWidth: 680 }}>
          <h1
            style={{
              fontFamily: "Syne,sans-serif",
              fontSize: "clamp(24px,5vw,48px)",
              fontWeight: 800,
              marginBottom: 12,
            }}
          >
            {cur.title}
          </h1>
          <p style={{ fontSize: 17, opacity: 0.9, marginBottom: 26 }}>{cur.sub}</p>
          <div style={row({ gap: 10, justifyContent: "center", flexWrap: "wrap" })}>
            <button style={btn({ background: "#fff", color: "var(--accent)", fontSize: 15 })} onClick={() => go("register")}>
              Get Started Free
            </button>
            <button
              style={{
                background: "transparent",
                color: "#fff",
                border: "2px solid #fff",
                borderRadius: 10,
                padding: "9px 20px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
              onClick={() => go("login")}
            >
              Login
            </button>
          </div>
        </div>
        <div style={row({ gap: 7, marginTop: 24 })}>
          {SLIDES.map((_, i) => (
            <div
              key={i}
              onClick={() => setSlide(i)}
              style={{
                width: i === slide ? 26 : 9,
                height: 9,
                borderRadius: 5,
                background: "rgba(255,255,255," + (i === slide ? 0.9 : 0.4) + ")",
                cursor: "pointer",
                transition: "all .3s",
              }}
            />
          ))}
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 30, fontWeight: 800, textAlign: "center", marginBottom: 8 }}>
            How CodeMate Works
          </h2>
          <p style={{ color: "var(--text2)", textAlign: "center", marginBottom: 36, fontSize: 15 }}>
            Simple steps to kickstart your developer journey
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            {how.map((h, i) => (
              <div key={i} style={card({ flex: "1 1 150px", maxWidth: 185, textAlign: "center", padding: 18 })}>
                <div style={{ fontSize: 32, marginBottom: 9 }}>{h.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 5 }}>{h.t}</div>
                <div style={{ color: "var(--text2)", fontSize: 12, lineHeight: 1.6 }}>{h.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" style={{ padding: "60px 20px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 30, fontWeight: 800, marginBottom: 16 }}>About Us</h2>
          <p style={{ color: "var(--text2)", lineHeight: 1.9, fontSize: 15 }}>
            CodeMate is a vibrant community platform built for developers, by developers. We believe every coder deserves a space to showcase their talent,
            connect with like-minded professionals, and grow their career. Founded in 2024, CodeMate bridges the gap between learning and professional
            opportunities. Our platform enables you to build an impressive portfolio, earn verifiable skill certificates, collaborate on projects, and
            network with top developers worldwide.
          </p>
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 30, fontWeight: 800, textAlign: "center", marginBottom: 36 }}>
            Why Use CodeMate?
          </h2>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
            {why.map((w, i) => (
              <div key={i} style={card({ flex: "1 1 190px", maxWidth: 230, textAlign: "center", padding: 24 })}>
                <div style={{ fontSize: 36, marginBottom: 11 }}>{w.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 7 }}>{w.t}</h3>
                <p style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.7 }}>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 20px", background: "var(--bg)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: 30, fontWeight: 800, textAlign: "center", marginBottom: 36 }}>
            What Developers Say
          </h2>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            {REVIEWS.slice(rSlide * 4, rSlide * 4 + 4).map((r, i) => (
              <div key={i} className="fu" style={card({ flex: "1 1 190px", maxWidth: 230, padding: 18 })}>
                <div style={row({ gap: 9, marginBottom: 9 })}>
                  <Avatar i={r.idx} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{r.name}</div>
                    <div style={{ color: "#f9ca24", fontSize: 12 }}>{"⭐".repeat(r.rating)}</div>
                  </div>
                </div>
                <p style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.6 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ background: "var(--bg3)", borderTop: "1px solid var(--border)", padding: "44px 20px 22px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 22, marginBottom: 24 }}>
            <div>
              <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 20, color: "var(--accent)", marginBottom: 5 }}>
                ⌨️ CodeMate
              </div>
              <p style={{ color: "var(--text2)", fontSize: 13 }}>Your trusted partner for your creative projects</p>
            </div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 14 }}>Quick Links</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {["Home", "Login", "Register"].map((l) => (
                  <span key={l} style={{ color: "var(--text2)", fontSize: 13, cursor: "pointer" }}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, textAlign: "center", color: "var(--text2)", fontSize: 12 }}>
            © 2024 CodeMate. All rights reserved. Made with ❤️ for developers.
          </div>
        </div>
      </footer>
    </div>
  );
}

