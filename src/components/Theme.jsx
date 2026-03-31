export default function Theme({ dark }) {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      :root {
        --bg: ${dark ? "#0d0d11" : "#f5f5f7"};
        --bg2: ${dark ? "#141418" : "#ffffff"};
        --bg3: ${dark ? "#1e1e26" : "#ebebeb"};
        --card: ${dark ? "#181820" : "#ffffff"};
        --border: ${dark ? "#28283a" : "#e0e0e0"};
        --text: ${dark ? "#e4e4f0" : "#111122"};
        --text2: ${dark ? "#8888a8" : "#666680"};
        --accent: #6c63ff;
        --green: #43e97b;
        --shadow: ${dark ? "0 2px 20px rgba(0,0,0,.5)" : "0 2px 20px rgba(0,0,0,.07)"};
      }
      body { background: var(--bg); color: var(--text); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 16px; }
      ::-webkit-scrollbar { width: 5px; }
      ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 4px; }
      ::-webkit-scrollbar-track { background: transparent; }
      input:focus, textarea:focus, select:focus { border-color: var(--accent) !important; outline: none; }
      @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
      .fu { animation: fadeUp .35s ease both; }
    `}</style>
  );
}

