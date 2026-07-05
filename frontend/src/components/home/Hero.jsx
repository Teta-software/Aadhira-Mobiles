import { Link } from "react-router-dom";
import { WHATSAPP_URL, CALL_URL } from "../../data/config";

const pills = [
  { num: "1000+", label: "Repairs Done" },
  { num: "4.9★", label: "Rating" },
  { num: "60 Min", label: "Express Fix" },
];

export default function Hero() {
  return (
    <>
      {/* ---------- Font faces (injected once) ---------- */}
      <style>{`
        @font-face {
          font-family: 'BigJohn';
          src: url('https://cdn.jsdelivr.net/gh/nicholasgasior/bigjohn@main/BigJohn.otf') format('opentype');
          font-weight: 900;
          font-display: swap;
        }
        @font-face {
          font-family: 'SlimJoe';
          src: url('https://cdn.jsdelivr.net/gh/nicholasgasior/bigjohn@main/SlimJoe.otf') format('opentype');
          font-weight: 300;
          font-display: swap;
        }

        /* Float animation for cards */
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes pulseDot {
          0%,100% { transform: scale(1); opacity: 1; }
          50%     { transform: scale(1.4); opacity: .6; }
        }

        .hero-float-card {
          animation: heroFloat 3s ease-in-out infinite;
        }
        .hero-float-card-delay {
          animation: heroFloat 3s ease-in-out infinite;
          animation-delay: 1.2s;
        }
        .pulse-dot {
          animation: pulseDot 1.4s ease-in-out infinite;
        }

        /* Big John responsive sizes */
        .ht-slim {
          display: block;
          font-family: 'SlimJoe', 'Inter', sans-serif;
          font-weight: 100;
          font-size: clamp(1.4rem, 3.8vw, 2.8rem);
          letter-spacing: .35em;
          text-transform: uppercase;
          color: #FFFDD0;
          opacity: .55;
          margin-bottom: .1em;
        }
        .ht-bold {
          display: block;
          font-family: 'BigJohn', 'Inter', sans-serif;
          font-weight: 900;
          font-size: clamp(3.4rem, 9vw, 7.5rem);
          letter-spacing: -.01em;
          text-transform: uppercase;
          color: #FFFDD0;
          line-height: .9;
        }
        .ht-outline {
          display: block;
          font-family: 'BigJohn', 'Inter', sans-serif;
          font-weight: 900;
          font-size: clamp(3.4rem, 9vw, 7.5rem);
          letter-spacing: -.01em;
          text-transform: uppercase;
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255,253,208,.2);
          line-height: .9;
          margin-top: .06em;
        }

        /* Nav link underline effect */
        .hero-nav-link {
          font-size: .72rem;
          font-weight: 600;
          letter-spacing: .13em;
          text-transform: uppercase;
          color: #FFFDD0;
          opacity: .75;
          position: relative;
          text-decoration: none;
          transition: opacity .2s;
        }
        .hero-nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px; left: 0;
          width: 0; height: 1.5px;
          background: #FFFDD0;
          transition: width .25s ease;
        }
        .hero-nav-link:hover { opacity: 1; }
        .hero-nav-link:hover::after { width: 100%; }

        /* Btn styles */
        .btn-cream-hero {
          background: #FFFDD0;
          color: #00151e;
          padding: .875rem 2.25rem;
          font-weight: 800;
          font-size: .78rem;
          letter-spacing: .12em;
          text-transform: uppercase;
          border-radius: 4px;
          border: 2px solid #FFFDD0;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          text-decoration: none;
          transition: background .2s, color .2s, transform .15s;
        }
        .btn-cream-hero:hover {
          background: #00151e;
          color: #FFFDD0;
          transform: translateY(-2px);
        }
        .btn-ghost-hero {
          background: transparent;
          color: #FFFDD0;
          padding: .875rem 2.25rem;
          font-weight: 600;
          font-size: .78rem;
          letter-spacing: .12em;
          text-transform: uppercase;
          border-radius: 4px;
          border: 1.5px solid rgba(255,253,208,.3);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: .5rem;
          text-decoration: none;
          transition: border-color .2s, transform .15s;
        }
        .btn-ghost-hero:hover {
          border-color: #FFFDD0;
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .hero-scene-wrap { display: none !important; }
          .hero-inner-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-eyebrow { justify-content: center !important; }
          .hero-desc-p  { margin: 0 auto 2.5rem !important; }
          .hero-btns-row { justify-content: center !important; }
          .hero-pills-row { justify-content: center !important; }
        }
        @media (max-width: 480px) {
          .ht-bold, .ht-outline { font-size: 3rem !important; }
          .ht-slim { font-size: 1.2rem !important; }
          .hero-btns-row { flex-direction: column; align-items: stretch !important; }
          .btn-cream-hero, .btn-ghost-hero { text-align: center; justify-content: center; }
        }
      `}</style>

      <section
        style={{
          minHeight: "100vh",
          background: "#00151e",
          paddingTop: "72px" /* nav height */,
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* ── Decorative rings ── */}
        {[
          {
            w: 600,
            h: 600,
            style: { right: -120, top: "50%", transform: "translateY(-50%)" },
          },
          {
            w: 400,
            h: 400,
            style: { right: -20, top: "50%", transform: "translateY(-50%)" },
          },
          { w: 200, h: 200, style: { left: "5%", bottom: "8%" } },
        ].map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: r.w,
              height: r.h,
              borderRadius: "50%",
              border: "1px solid rgba(255,253,208,.06)",
              pointerEvents: "none",
              ...r.style,
            }}
          />
        ))}

        {/* Diagonal stripe */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "50%",
            background:
              "linear-gradient(135deg, transparent 0%, rgba(255,253,208,.03) 100%)",
            clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
            pointerEvents: "none",
          }}
        />

        {/* ── Hero inner grid ── */}
        <div
          className="hero-inner-grid"
          style={{
            maxWidth: 1300,
            margin: "0 auto",
            width: "100%",
            padding: "5rem 5%",
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "4rem",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* ── LEFT CONTENT ── */}
          <div className="hero-left">
            {/* Eyebrow */}
            <div
              className="hero-eyebrow"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: ".75rem",
                fontSize: ".65rem",
                fontWeight: 700,
                letterSpacing: ".45em",
                textTransform: "uppercase",
                color: "#FFFDD0",
                opacity: 0.5,
                marginBottom: "1.75rem",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: 32,
                  height: 1,
                  background: "#FFFDD0",
                  opacity: 0.4,
                }}
              />
              Chennai's Most Trusted Mobile Repair
            </div>

            {/* Big John title */}
            <div style={{ marginBottom: "2rem", lineHeight: 1 }}>
              <span className="ht-slim">Your Device Deserves</span>
              <span className="ht-bold">THE BEST</span>
              <span className="ht-bold">REPAIR</span>
              <span className="ht-outline">AADHIRA</span>
            </div>

            {/* Description */}
            <p
              className="hero-desc-p"
              style={{
                fontSize: "1rem",
                fontWeight: 300,
                lineHeight: 1.8,
                color: "#FFFDD0",
                opacity: 0.65,
                maxWidth: 430,
                marginBottom: "2.5rem",
              }}
            >
              Fast, reliable and affordable mobile repairs with{" "}
              <strong style={{ fontWeight: 700, opacity: 1 }}>
                free home pickup
              </strong>{" "}
              across Chennai. Certified technicians, all products are have
              branded warranty and same-day service.
            </p>

            {/* CTA buttons */}
            <div
              className="hero-btns-row"
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                marginBottom: "3rem",
              }}
            >
              <Link to="/book" className="btn-cream-hero">
                <svg
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-.5 1.5 1.96 2.5H17V9.5h2.5zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2.22-3c-.55-.61-1.35-1-2.22-1s-1.67.39-2.22 1H3V6h12v9H8.22zm9.78 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                </svg>
                Book Pickup
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost-hero"
              >
                <svg
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                WhatsApp Us
              </a>
            </div>

            {/* Stat pills */}
            <div
              className="hero-pills-row"
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
            >
              {pills.map((p) => (
                <div
                  key={p.label}
                  style={{
                    background: "rgba(255,253,208,.07)",
                    border: "1px solid rgba(255,253,208,.12)",
                    borderRadius: 40,
                    padding: ".5rem 1.2rem",
                    display: "flex",
                    alignItems: "center",
                    gap: ".6rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1rem",
                      fontWeight: 800,
                      color: "#FFFDD0",
                    }}
                  >
                    {p.num}
                  </span>
                  <span
                    style={{
                      fontSize: ".65rem",
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "#FFFDD0",
                      opacity: 0.5,
                    }}
                  >
                    {p.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT — Phone SVG scene ── */}
          <div
            className="hero-scene-wrap"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            {/* Glow */}
            <div
              style={{
                position: "absolute",
                width: 340,
                height: 340,
                background:
                  "radial-gradient(circle, rgba(255,253,208,.07) 0%, transparent 70%)",
                borderRadius: "50%",
              }}
            />

            {/* Phone SVG */}
            <svg
              width="240"
              height="460"
              viewBox="0 0 280 540"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                position: "relative",
                zIndex: 1,
                filter: "drop-shadow(0 40px 60px rgba(0,0,0,.5))",
              }}
            >
              <rect
                x="20"
                y="10"
                width="240"
                height="520"
                rx="36"
                fill="#FFFDD0"
                opacity=".95"
              />
              <rect
                x="20"
                y="10"
                width="240"
                height="520"
                rx="36"
                stroke="rgba(0,21,30,.15)"
                strokeWidth="1"
              />
              <rect
                x="32"
                y="50"
                width="216"
                height="440"
                rx="22"
                fill="url(#sg)"
              />
              <rect
                x="32"
                y="50"
                width="216"
                height="36"
                rx="0"
                fill="rgba(0,21,30,.85)"
              />
              <rect
                x="32"
                y="50"
                width="216"
                height="14"
                rx="0"
                fill="rgba(0,21,30,.85)"
              />
              <rect
                x="108"
                y="22"
                width="64"
                height="14"
                rx="7"
                fill="#000e15"
                opacity=".35"
              />
              <rect
                x="44"
                y="100"
                width="192"
                height="110"
                rx="12"
                fill="rgba(0,21,30,.06)"
              />
              <text
                x="140"
                y="162"
                textAnchor="middle"
                fontSize="42"
                fontFamily="Arial"
              >
                📱
              </text>
              <rect
                x="50"
                y="230"
                width="42"
                height="42"
                rx="10"
                fill="rgba(0,21,30,.07)"
              />
              <rect
                x="104"
                y="230"
                width="42"
                height="42"
                rx="10"
                fill="rgba(0,21,30,.07)"
              />
              <rect
                x="158"
                y="230"
                width="42"
                height="42"
                rx="10"
                fill="rgba(0,21,30,.07)"
              />
              <rect
                x="50"
                y="284"
                width="42"
                height="42"
                rx="10"
                fill="rgba(0,21,30,.07)"
              />
              <rect
                x="104"
                y="284"
                width="42"
                height="42"
                rx="10"
                fill="rgba(0,21,30,.07)"
              />
              <rect
                x="158"
                y="284"
                width="42"
                height="42"
                rx="10"
                fill="rgba(0,21,30,.07)"
              />
              <rect
                x="110"
                y="466"
                width="60"
                height="5"
                rx="2.5"
                fill="rgba(0,21,30,.25)"
              />
              <rect
                x="14"
                y="130"
                width="6"
                height="50"
                rx="3"
                fill="rgba(0,21,30,.15)"
              />
              <rect
                x="14"
                y="190"
                width="6"
                height="35"
                rx="3"
                fill="rgba(0,21,30,.15)"
              />
              <rect
                x="260"
                y="140"
                width="6"
                height="65"
                rx="3"
                fill="rgba(0,21,30,.15)"
              />
              <defs>
                <linearGradient
                  id="sg"
                  x1="32"
                  y1="50"
                  x2="248"
                  y2="490"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#e4f0f6" />
                  <stop offset="100%" stopColor="#c8dde8" />
                </linearGradient>
              </defs>
            </svg>

            {/* Float card: Open hours */}
            <div
              className="hero-float-card"
              style={{
                position: "absolute",
                top: 30,
                left: -30,
                background: "#FFFDD0",
                borderRadius: 12,
                padding: ".75rem 1rem",
                boxShadow: "0 12px 40px rgba(0,0,0,.25)",
                zIndex: 2,
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: ".4rem" }}
              >
                <div
                  className="pulse-dot"
                  style={{
                    width: 7,
                    height: 7,
                    background: "#22c55e",
                    borderRadius: "50%",
                    boxShadow: "0 0 6px rgba(34,197,94,.9)",
                  }}
                />
                <span
                  style={{
                    fontSize: ".72rem",
                    fontWeight: 600,
                    color: "#00151e",
                  }}
                >
                  Online Service Available From · 9AM–7PM
                </span>
              </div>
            </div>

            {/* Float card: Express */}
            <div
              className="hero-float-card-delay"
              style={{
                position: "absolute",
                bottom: 50,
                right: -25,
                background: "#FFFDD0",
                borderRadius: 12,
                padding: ".75rem 1rem",
                boxShadow: "0 12px 40px rgba(0,0,0,.25)",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  fontSize: ".58rem",
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "#4a6272",
                }}
              >
                Express Repair
              </div>
              <div
                style={{
                  fontSize: "1rem",
                  fontWeight: 800,
                  color: "#00151e",
                  marginTop: ".1rem",
                }}
              >
                ⚡ 60 Min Fix
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            animation: "heroFloat 2s ease-in-out infinite",
          }}
        >
          <span
            style={{
              fontSize: ".65rem",
              color: "rgba(255,253,208,.4)",
              letterSpacing: ".1em",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="rgba(255,253,208,.4)"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </section>
    </>
  );
}
