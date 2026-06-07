import React from "react";
import { useState, useEffect, useRef } from "react";

const CONFETTI_COLORS = ["#FF6B9D", "#FFD93D", "#6BCB77", "#4D96FF", "#FF6B6B", "#C77DFF", "#FF9A3C"];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function Confetti() {
  const [pieces, setPieces] = useState([]);
  useEffect(() => {
    const arr = Array.from({ length: 80 }, (_, i) => {
      const size = randomBetween(8, 16);
      const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      const left = randomBetween(0, 100);
      const delay = randomBetween(0, 3);
      const duration = randomBetween(3, 6);
      const rotate = randomBetween(0, 360);
      const shape = Math.random() > 0.5 ? "50%" : "0%";
      return { id: i, size, color, left, delay, duration, rotate, shape };
    });
    setPieces(arr);
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {pieces.map((p) => (
        <div key={p.id} style={{
          position: "absolute", left: `${p.left}%`, top: "-20px",
          width: p.size, height: p.size, backgroundColor: p.color,
          borderRadius: p.shape, transform: `rotate(${p.rotate}deg)`,
          animation: `confettiFall ${p.duration}s ${p.delay}s ease-in infinite`,
          opacity: 0.85,
        }} />
      ))}
    </div>
  );
}

const MEMORIES = [
  { emoji: "🍕", title: "The Great Pizza Incident", desc: "That time we ordered 'just one slice' and ended up closing the place down. Zero regrets." },
  { emoji: "🎤", title: "Karaoke Legends", desc: "Our rendition of that song should honestly be illegal. The crowd loved us (we think)." },
  { emoji: "🛒", title: "The 10-Minute Trip", desc: "That errands run that somehow became a 4-hour adventure. Classic us." },
  { emoji: "😭", title: "Movie Night Disasters", desc: "We said 'just one episode' fourteen times. Finished the whole season. Worth it." },
  { emoji: "🗺️", title: "Getting Gloriously Lost", desc: "GPS said left, we said right. We found something better anyway. Probably." },
  { emoji: "🧋", title: "Bubble Tea Obsession", desc: "We've tried every flavor. Some were criminal. We keep going back anyway." },
];

const PHOTOS = [
  { id: 1, label: "📸 Add your fave pic together", color: "#FFD6E7" },
  { id: 2, label: "🌟 That iconic selfie", color: "#D6F0FF" },
  { id: 3, label: "🎉 Best night ever", color: "#D6FFE4" },
  { id: 4, label: "☀️ Adventures & chaos", color: "#FFF3D6" },
];

function CountdownTimer() {
  const target = useRef(new Date(Date.now() + 7 * 24 * 3600 * 1000));
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = target.current - new Date();
      if (diff <= 0) return setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
      {[["d", "Days"], ["h", "Hrs"], ["m", "Mins"], ["s", "Secs"]].map(([k, label]) => (
        <div key={k} style={{
          background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)",
          border: "2px solid rgba(255,255,255,0.3)", borderRadius: 20,
          padding: "18px 24px", textAlign: "center", minWidth: 80,
        }}>
          <div style={{ fontSize: 40, fontFamily: "'Playfair Display', serif", fontWeight: 900, color: "#fff", lineHeight: 1 }}>
            {String(timeLeft[k] ?? 0).padStart(2, "0")}
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", marginTop: 4, letterSpacing: 2, textTransform: "uppercase" }}>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function MemoryCard({ emoji, title, desc, index }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div onClick={() => setFlipped(f => !f)} style={{ cursor: "pointer", perspective: 800, height: 180, animation: `floatIn 0.6s ${index * 0.1}s both` }}>
      <div style={{
        position: "relative", width: "100%", height: "100%",
        transformStyle: "preserve-3d",
        transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
        transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
      }}>
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden",
          background: "rgba(255,255,255,0.12)", backdropFilter: "blur(12px)",
          border: "2px solid rgba(255,255,255,0.25)", borderRadius: 20,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: 20,
        }}>
          <div style={{ fontSize: 40 }}>{emoji}</div>
          <div style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, textAlign: "center" }}>{title}</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", letterSpacing: 1 }}>TAP TO REVEAL ✨</div>
        </div>
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden",
          transform: "rotateY(180deg)", background: "rgba(255,255,255,0.95)",
          borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        }}>
          <p style={{ color: "#333", fontFamily: "'Lora', serif", fontSize: 14, textAlign: "center", lineHeight: 1.7, margin: 0 }}>{desc}</p>
        </div>
      </div>
    </div>
  );
}

const App=()=> {
  const [sparkles, setSparkles] = useState([]);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowMessage(true), 600);
  }, []);

  const handleClick = (e) => {
    const id = Date.now() + Math.random();
    const emojis = ["✨", "🎉", "💖", "🌟", "🎈", "🥳"];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    setSparkles(s => [...s, { id, x: e.clientX, y: e.clientY, emoji }]);
    setTimeout(() => setSparkles(s => s.filter(sp => sp.id !== id)), 800);
  };

  return (
    <div onClick={handleClick} style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FF6BAE 0%, #C77DFF 35%, #4D96FF 70%, #FF9A3C 100%)",
      fontFamily: "'Lora', serif",
      overflowX: "hidden",
      position: "relative",
      cursor: "crosshair",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
        @keyframes confettiFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
        @keyframes floatIn {
          from { opacity: 0; transform: translateY(30px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes sparkle {
          0% { transform: translate(-50%,-50%) scale(0); opacity: 1; }
          100% { transform: translate(-50%,-80px) scale(1.4); opacity: 0; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes wobble {
          0%, 100% { transform: rotate(-3deg) scale(1); }
          50% { transform: rotate(3deg) scale(1.05); }
        }
        * { box-sizing: border-box; }
      `}</style>

      <Confetti />

      {sparkles.map(sp => (
        <div key={sp.id} style={{
          position: "fixed", left: sp.x, top: sp.y,
          fontSize: 28, pointerEvents: "none", zIndex: 9999,
          animation: "sparkle 0.8s ease-out forwards",
        }}>{sp.emoji}</div>
      ))}

      <div style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto", padding: "40px 20px 80px" }}>

        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: 56, animation: "slideUp 0.8s ease both" }}>
          <div style={{ fontSize: 80, marginBottom: 8, animation: "wobble 2s ease-in-out infinite", display: "inline-block" }}>🎂</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(44px, 10vw, 84px)",
            fontWeight: 900, color: "#fff", margin: 0, lineHeight: 1.1,
            textShadow: "0 4px 30px rgba(0,0,0,0.2)",
          }}>Happy Birthday,</h1>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(52px, 12vw, 100px)",
            fontWeight: 900, fontStyle: "italic", color: "#FFD93D",
            margin: 0, lineHeight: 1,
            textShadow: "0 0 60px rgba(255,217,61,0.6)",
            animation: "pulse 2s ease-in-out infinite",
          }}>You! 🌟</h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 17, marginTop: 14, fontStyle: "italic" }}>
            (Yes, you. Don't look behind you. 👀)
          </p>
        </div>

        {/* Countdown */}
        <div style={{
          background: "rgba(0,0,0,0.2)", backdropFilter: "blur(20px)",
          borderRadius: 28, border: "2px solid rgba(255,255,255,0.2)",
          padding: "36px 28px", marginBottom: 36, animation: "floatIn 0.8s 0.2s both",
        }}>
          <h2 style={{ color: "#FFD93D", fontFamily: "'Playfair Display', serif", textAlign: "center", margin: "0 0 24px", fontSize: 22 }}>
            🎉 The Big Day Is Coming...
          </h2>
          <CountdownTimer />
        </div>

        {/* Message */}
        {showMessage && (
          <div style={{
            background: "rgba(255,255,255,0.13)", backdropFilter: "blur(16px)",
            border: "2px solid rgba(255,255,255,0.3)", borderRadius: 28,
            padding: "40px 36px", marginBottom: 36, animation: "floatIn 0.9s both",
          }}>
            <div style={{ fontSize: 36, textAlign: "center", marginBottom: 16 }}>💌</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#FFD93D", textAlign: "center", margin: "0 0 20px", fontSize: 26 }}>
              A Note From Your Chaotic Partner in Crime
            </h2>
            <p style={{ color: "rgba(255,255,255,0.92)", lineHeight: 1.9, fontSize: 16, margin: "0 0 14px" }}>
              Okay, real talk for a second — you are genuinely one of the best things that has ever happened to me. We've laughed until we couldn't breathe, made terrible decisions <em>together</em>, and somehow made every ordinary moment feel like a whole movie.
            </p>
            <p style={{ color: "rgba(255,255,255,0.92)", lineHeight: 1.9, fontSize: 16, margin: "0 0 14px" }}>
              You are brilliant, ridiculous, kind, and absolutely feral in the best possible way. The world is genuinely more fun because you exist in it.
            </p>
            <p style={{ color: "#FFD93D", lineHeight: 1.9, fontSize: 17, fontStyle: "italic", margin: 0, fontFamily: "'Playfair Display', serif" }}>
              Here's to you, your birthday, and whatever chaos we cook up next. 🥂✨
            </p>
          </div>
        )}

        {/* Photos */}
        <div style={{ marginBottom: 36, animation: "floatIn 0.8s 0.3s both" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#fff", textAlign: "center", marginBottom: 20, fontSize: 28 }}>
            📷 Our Highlights Reel
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
            {PHOTOS.map((p) => (
              <div key={p.id}
                style={{
                  background: p.color, borderRadius: 20, height: 140,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, color: "#666", fontStyle: "italic", textAlign: "center",
                  padding: 12, border: "3px dashed rgba(0,0,0,0.1)",
                  transition: "transform 0.25s, box-shadow 0.25s",
                  cursor: "pointer",
                }}
                onMouseOver={e => { e.currentTarget.style.transform = "scale(1.04) rotate(1deg)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.15)"; }}
                onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
              >{p.label}</div>
            ))}
          </div>
        </div>

        {/* Memory Cards */}
        <div style={{ marginBottom: 60, animation: "floatIn 0.8s 0.4s both" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#fff", textAlign: "center", marginBottom: 6, fontSize: 28 }}>
            🧠 Our Greatest Hits
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", textAlign: "center", marginBottom: 22, fontSize: 14, fontStyle: "italic" }}>
            Tap each card to relive the chaos
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 16 }}>
            {MEMORIES.map((m, i) => <MemoryCard key={i} {...m} index={i} />)}
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", animation: "floatIn 0.8s 0.6s both" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎈🎊🥳🎁🎂</div>
          <p style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontSize: 22, fontStyle: "italic", margin: "0 0 8px" }}>
            "Here's to another year of being absolutely unhinged together."
          </p>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13 }}>Click anywhere for surprise sparkles ✨</p>
        </div>

      </div>
    </div>
  );
}

export default App;