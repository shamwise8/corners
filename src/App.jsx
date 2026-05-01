import { useState } from "react";

const PICKS = [
  {
    type: "GAME",
    title: "Death Stranding Director's Cut",
    rating: 9,
    take: "Meditative and frustrating at first — once you hit the flow, the dopamine and story hit hard. A game I put off for years and never knew I needed.",
    year: 2021,
    color: "#4EA8FF",
  },
  {
    type: "GAME",
    title: "Death Stranding 2",
    rating: 9.5,
    take: "Just play the first one first. No comment needed — more immersive, better gameplay, you'll want more of it.",
    year: 2025,
    color: "#4EA8FF",
  },
  {
    type: "SERIES",
    title: "Silo",
    rating: 10,
    take: "Opens up the world beautifully. Slow burn that is completely worth every episode. One of the best world-builds in recent memory.",
    year: 2023,
    color: "#F2A65A",
  },
  {
    type: "SERIES",
    title: "The Studio",
    rating: 10,
    take: "Hilarious — laughed my ass off. Packed with Hollywood insights. Wish it was longer but every minute was earned.",
    year: 2025,
    color: "#F2A65A",
  },
  {
    type: "SERIES",
    title: "Masters of the Air",
    rating: 7.5,
    take: "By the time you're through the first episode you'll realise this is not your war hero fun show — you're in for a tensed plane ride. Feeling the fear and emotion of every pilot on every mission.",
    year: 2024,
    color: "#F2A65A",
  },
  {
    type: "SERIES",
    title: "Ted Lasso",
    rating: 10,
    take: "Feel-good comedy with real emotional depth. Brings joy every episode. Easily rewatchable — rare for any show.",
    year: 2021,
    color: "#F2A65A",
  },
  {
    type: "FILM",
    title: "One Battle After Another",
    rating: 7.5,
    take: "Three-act journey — drama, then comedy, then action. The final arc is thrilling and earns every minute before it.",
    year: 2025,
    color: "#10B981",
  },
  {
    type: "SERIES",
    title: "Margo's Got Money Trouble",
    rating: 8,
    take: "Ran out of things on Apple TV and stumbled onto this — surprisingly good. First episode dumps a lot of context but push through and it opens up into something funny, relatable, and not too heavy. Apple TV production quality does its thing.",
    year: 2024,
    color: "#F2A65A",
  },
  {
    type: "SERIES",
    title: "Tehran",
    rating: 7.5,
    take: "Tough first episode but push through — S2 and S3 fix the pacing completely and it gets consistently thrilling. Strong characters, real plot twists, and an unexpectedly honest look at life in Iran and Israel. Not for everyone, but it gave me perspectives I didn't expect.",
    year: 2022,
    color: "#F2A65A",
    seasonNote: "S2 & S3 ↑",
  },
  {
    type: "SERIES",
    title: "For All Mankind",
    rating: 8.8,
    take: "What if Russia won the Space Race? Just watch it. Gets past the first episode and you're in for a treat — space exploration, a captivating cast, and a show that jumps through time mercilessly across seasons while keeping the same actors aging in real time. Each season bridges closer to the present. Ambitious, surprising, and worth every episode.",
    year: 2019,
    color: "#F2A65A",
    seasonNote: "S2 finale ↑",
  },
  {
    type: "SERIES",
    title: "Monarch: Legacy of Monsters",
    rating: 8.5,
    take: "S1 is a solid 8, S2 jumps to a 9 — world-building gets richer and the drama earns its weight. The Kurt Russell / Wyatt Russell dual casting for the same character across time periods is genuinely clever. Could use more monster screen time but never a deal-breaker.",
    year: 2023,
    color: "#F2A65A",
    seasonNote: "S2 ↑",
  },
];

const TYPE_COLORS = {
  ALL: "#EDE7D9",
  GAME: "#4EA8FF",
  SERIES: "#F2A65A",
  FILM: "#10B981",
  BOOK: "#C084FC",
  GADGET: "#E85D26",
};

const TYPE_ICONS = {
  GAME: "🎮",
  SERIES: "📺",
  FILM: "🎬",
  GADGET: "📦",
  BOOK: "📖",
};

const RATING_LABEL = (r) => {
  if (r >= 10) return "Perfect";
  if (r >= 9) return "Essential";
  if (r >= 8) return "Great";
  if (r >= 7) return "Good";
  return "Decent";
};

function RatingBar({ rating }) {
  const pct = (rating / 10) * 100;
  const color = rating >= 9.5 ? "#F2A65A" : rating >= 9 ? "#EDE7D9" : rating >= 7.5 ? "#8A7D72" : "#4A3F35";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, height: 2, background: "#2D2620", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 2, transition: "width 0.6s ease" }} />
      </div>
      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 13, color, minWidth: 28, textAlign: "right" }}>{rating}</span>
    </div>
  );
}

function CornerCard({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#1A1410" : "#120F0C",
        border: `1px solid ${hovered ? "#3D3530" : "#2D2620"}`,
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        cursor: "default",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-2px)" : "none",
        animation: `fadeUp 0.5s ease ${Math.min(index, 12) * 0.06}s both`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Thumbnail */}
      <div style={{
        width: "100%",
        aspectRatio: "16/9",
        background: `linear-gradient(135deg, #1A1410, #0A0705)`,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}>
        {item.thumbnail && !imgError ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            onError={() => setImgError(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85, transition: "transform 0.5s ease, opacity 0.3s ease", transform: hovered ? "scale(1.04)" : "scale(1)" }}
          />
        ) : (
          <div style={{
            width: "100%", height: "100%",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 10,
            backgroundImage: `repeating-linear-gradient(45deg, transparent 0, transparent 14px, ${item.color}08 14px, ${item.color}08 15px)`,
            position: "relative",
          }}>
            <div style={{
              fontSize: 32,
              opacity: 0.35,
              filter: "grayscale(0.3)",
              transition: "transform 0.4s ease",
              transform: hovered ? "scale(1.1)" : "scale(1)",
            }}>{TYPE_ICONS[item.type]}</div>
            <div style={{
              fontSize: 8, color: `${item.color}88`, letterSpacing: 3,
              fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
            }}>NO COVER</div>
          </div>
        )}
        {/* Type badge overlay */}
        <div style={{
          position: "absolute", top: 10, left: 10,
          fontSize: 8, fontWeight: 700, letterSpacing: 2.5,
          color: item.color, fontFamily: "'DM Sans', sans-serif",
          background: "#0A0705cc",
          padding: "3px 8px", borderRadius: 1,
          border: `1px solid ${item.color}44`,
          backdropFilter: "blur(4px)",
        }}>{item.type}</div>
        {/* Season badge */}
        {item.seasonNote && (
          <div style={{
            position: "absolute", top: 32, left: 10,
            fontSize: 8, fontWeight: 700, letterSpacing: 1,
            color: "#10B981", fontFamily: "'DM Sans', sans-serif",
            background: "#10B98122", padding: "2px 6px", borderRadius: 1,
            border: "1px solid #10B98155",
            backdropFilter: "blur(4px)",
          }}>{item.seasonNote}</div>
        )}
        {/* Year badge */}
        <div style={{
          position: "absolute", top: 10, right: 10,
          fontSize: 8, color: "#4A3F35", fontFamily: "'DM Sans', sans-serif",
          background: "#0A0705cc", padding: "3px 8px", borderRadius: 1,
          backdropFilter: "blur(4px)",
        }}>{item.year}</div>
        {/* Accent line */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, ${item.color}88, transparent)`,
          opacity: hovered ? 1 : 0.3,
          transition: "opacity 0.3s",
        }} />
      </div>

      {/* Content */}
      <div style={{ padding: "20px 20px 18px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        {/* Title */}
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: 17,
          lineHeight: 1.25,
          color: "#EDE7D9",
          letterSpacing: -0.3,
        }}>{item.title}</div>

        {/* Take */}
        <div style={{
          fontSize: 12,
          color: "#7A6D62",
          lineHeight: 1.7,
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          flex: 1,
        }}>{item.take}</div>

        {/* Rating */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
          <RatingBar rating={item.rating} />
          <div style={{ fontSize: 9, color: "#4A3F35", letterSpacing: 2, fontFamily: "'DM Sans', sans-serif" }}>
            {RATING_LABEL(item.rating).toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Corners() {
  const [filter, setFilter] = useState("ALL");
  const filtered = filter === "ALL" ? PICKS : PICKS.filter(p => p.type === filter);

  // Counts per type for filter pills
  const counts = PICKS.reduce((acc, p) => {
    acc[p.type] = (acc[p.type] || 0) + 1;
    return acc;
  }, { ALL: PICKS.length });

  return (
    <div style={{
      fontFamily: "'DM Sans', sans-serif",
      background: "#0A0705",
      color: "#EDE7D9",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400;1,700&family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #0A0705; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: none; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0A0705; }
        ::-webkit-scrollbar-thumb { background: #2D2620; border-radius: 2px; }
        .filter-btn { transition: all 0.2s ease; cursor: pointer; border: none; background: none; }
        .filter-btn:hover { opacity: 1 !important; }
        .pad { padding-left: clamp(20px, 4vw, 48px); padding-right: clamp(20px, 4vw, 48px); }
        @media (max-width: 640px) {
          .nav-pad { padding-top: 16px !important; padding-bottom: 16px !important; }
          .hero-pad { padding-top: 56px !important; padding-bottom: 36px !important; }
        }
      `}</style>

      {/* NAV */}
      <nav className="nav-pad pad" style={{
        position: "sticky", top: 0, zIndex: 100,
        paddingTop: 20, paddingBottom: 20,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "#0A0705ee",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #1A1410",
      }}>
        <a href="https://www.shamwise.com" style={{
          textDecoration: "none",
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15, color: "#EDE7D9", letterSpacing: -0.5 }}>Shamwise</span>
          <span style={{ fontSize: 11, color: "#4A3F35", letterSpacing: 1 }}>/ corners</span>
        </a>
        <div style={{ fontSize: 11, color: "#4A3F35", letterSpacing: 2 }}>
          {filtered.length} {filter === "ALL" ? "PICKS" : filter + "S"}
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-pad pad" style={{ paddingTop: 72, paddingBottom: 48, position: "relative" }}>
        {/* Background text */}
        <div style={{
          position: "absolute", top: 20, right: -20,
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(80px, 15vw, 180px)",
          fontWeight: 900,
          color: "#120F0C",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: -8,
        }}>CORNERS</div>

        <div style={{ position: "relative", maxWidth: 560, animation: "slideIn 0.6s ease both" }}>
          <div style={{ fontSize: 10, letterSpacing: 4, color: "#4A3F35", marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>
            WHAT I'M INTO
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 900,
            fontSize: "clamp(42px, 6vw, 80px)",
            lineHeight: 0.95,
            letterSpacing: -3,
            marginBottom: 20,
          }}>
            Films, games,<br />
            <span style={{ fontStyle: "italic", fontWeight: 400, color: "#6A5D52" }}>series & books</span><br />
            I actually liked.
          </h1>
          <p style={{ fontSize: 14, color: "#6A5D52", lineHeight: 1.7, fontWeight: 300, maxWidth: 380 }}>
            No algorithm. No sponsored picks. Just things worth your time — rated honestly, described in one breath.
          </p>
        </div>
      </section>

      {/* FILTER */}
      <div className="pad" style={{ paddingBottom: 32, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {["ALL", "GAME", "SERIES", "FILM", "BOOK", "GADGET"].map(t => {
          const active = filter === t;
          const col = TYPE_COLORS[t];
          const count = counts[t] || 0;
          const disabled = count === 0 && t !== "ALL";
          return (
            <button
              key={t}
              className="filter-btn"
              onClick={() => !disabled && setFilter(t)}
              disabled={disabled}
              style={{
                padding: "8px 16px",
                borderRadius: 2,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 2,
                color: active ? "#0A0705" : col,
                background: active ? col : "transparent",
                border: `1px solid ${active ? col : "#2D2620"}`,
                opacity: disabled ? 0.25 : (active ? 1 : 0.7),
                fontFamily: "'DM Sans', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: disabled ? "not-allowed" : "pointer",
              }}
            >
              <span>{t}</span>
              <span style={{
                fontSize: 9,
                opacity: 0.7,
                fontWeight: 500,
                color: active ? "#0A0705" : col,
              }}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* DIVIDER */}
      <div className="pad"><div style={{ height: 1, background: "linear-gradient(90deg, #2D2620, transparent)", marginBottom: 32 }} /></div>

      {/* GRID */}
      <section className="pad" style={{ paddingBottom: 80 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#4A3F35", fontSize: 13, letterSpacing: 2 }}>
            NOTHING HERE YET
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 14,
          }}>
            {filtered.map((item, i) => (
              <CornerCard key={item.title} item={item} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="pad" style={{
        borderTop: "1px solid #1A1410",
        paddingTop: 24, paddingBottom: 24,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 12,
      }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 13, color: "#2D2620" }}>Shamwise</span>
        <span style={{ fontSize: 11, color: "#2D2620", letterSpacing: 1 }}>CORNERS — PERSONAL LOG</span>
        <a href="https://www.shamwise.com" style={{ fontSize: 11, color: "#4A3F35", textDecoration: "none", letterSpacing: 1 }}>← BACK TO SHAMWISE</a>
      </footer>
    </div>
  );
}
