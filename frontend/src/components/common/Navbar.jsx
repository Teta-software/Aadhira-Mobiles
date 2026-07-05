import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CALL_URL, WHATSAPP_URL } from "../../data/config";
import logo from "../../assets/Aadhiralogo.png";

// Height reserved for the fixed logo block (used by other components to offset content)
const NAV_H = 96;

const navLinks = [
  { label: "Services", href: "/#services", active: false },
  { label: "How It Works", href: "/#process", active: false },
  { label: "Brands", href: "/#brands", active: false },
  { label: "Reviews", href: "/#testimonials", active: false },
  { label: "FAQ", href: "/#faq", active: false },
  { label: "Contact", href: "/#contact", active: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const location = useLocation();

  useEffect(() => {
    // Hide the floating nav once scrolled past the hero section, and only
    // bring it back when scrolled all the way back to the top.
    // Looks for an element with id="hero" or data-hero on the page; falls
    // back to one viewport height if neither is found.
    const getHeroHeight = () => {
      const heroEl =
        document.getElementById("hero") ||
        document.querySelector("[data-hero]");
      return heroEl ? heroEl.offsetHeight : window.innerHeight;
    };

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > getHeroHeight() - 80);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <style>{`
        /* ── Fixed logo — sits on its own, top-left, independent of the nav group ── */
        .am-logo-fixed {
          position: fixed;
          top: 14px;
          left: 4%;
          z-index: 1001;
          display: flex;
          align-items: center;
          transition: transform .35s ease, opacity .35s ease;
        }
        .am-logo-fixed.is-hidden {
          transform: translateY(-140%);
          opacity: 0;
          pointer-events: none;
        }
        .am-logo-link {
          text-decoration: none;
          display: flex;
          align-items: center;
        }
        .am-logo-img {
          height: 84px;
          width: auto;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 4px 14px rgba(0,0,0,.35));
          transition: height .25s ease;
        }
        @media (max-width: 900px) {
          .am-logo-img { height: 64px; }
        }
        @media (max-width: 480px) {
          .am-logo-fixed { top: 10px; left: 5%; }
          .am-logo-img { height: 50px; }
        }

        /* ── Nav row spans the full width so the pill nav can be truly
           centered on the page, while Call Now + Book Pickup stay grouped
           and pinned to the right edge independently. ── */
        .am-nav-float {
          position: fixed;
          top: 22px;
          left: 0;
          right: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0;
          padding: 0 4%;
          transition: top .3s ease, transform .35s ease, opacity .35s ease;
        }
        .am-nav-float.is-hidden {
          transform: translateY(-140%);
          opacity: 0;
          pointer-events: none;
        }
        @media (max-width: 480px) {
          .am-nav-float { top: 14px; }
        }

        /* ── Right-hand group: Call Now + Book Pickup, pinned to the
           right edge of the nav row independently of the centered
           pill nav. ── */
        .am-nav-right-group {
          position: absolute;
          right: 4%;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          gap: 18px;
        }

        /* ── Pill nav (desktop links) ──
           Scrolls horizontally instead of disappearing when links don't
           fit. Scrollbar is hidden but the area stays swipeable/scrollable. */
        .am-pill-nav {
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, rgba(11,38,46,0.92), rgba(0,21,30,0.92));
          border: 1px solid rgba(255,253,208,0.22);
          border-radius: 999px;
          padding: 6px 6px;
          gap: 2px;
          flex-shrink: 1;
          min-width: 0;
          max-width: min(100%, calc(100vw - 420px));
          overflow-x: auto;
          overflow-y: hidden;
          scrollbar-width: none;
          -ms-overflow-style: none;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 10px 30px rgba(0,21,30,.28), 0 0 0 1px rgba(255,253,208,0.04);
        }
        .am-pill-nav::-webkit-scrollbar { display: none; }
        .am-pill-link {
          padding: 9px 18px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          color: rgba(255,253,208,0.68);
          transition: color .2s, background .2s;
          white-space: nowrap;
          flex-shrink: 0;
          border: 1px solid transparent;
        }
        .am-pill-link:hover {
          color: #FFFDD0;
          background: rgba(255,253,208,0.08);
        }
        .am-pill-link.active {
          background: rgba(255,253,208,0.12);
          border-color: rgba(255,253,208,0.18);
          color: #FFFDD0;
        }

        /* ── CTA button (desktop) ── */
        .am-cta-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #FFFDD0, #e8e4a8);
          color: #00151e;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 7px 7px 7px 18px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: transform .15s, box-shadow .2s;
          flex-shrink: 0;
          white-space: nowrap;
          box-shadow: 0 10px 30px rgba(0,21,30,.28);
        }
        .am-cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(255,253,208,0.2);
        }
        .am-cta-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #00151e;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* ── Call link (desktop) — now a regular flex item inside the
           right-aligned nav group, sitting between the pill nav and the
           Book Pickup CTA, instead of its own separately-positioned
           fixed element. Visibility/hiding is handled by the parent
           .am-nav-float, so this only needs its own look. ── */
        .am-call-link {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,253,208,0.6);
          text-decoration: none;
          display: none;
          align-items: center;
          gap: 6px;
          transition: color .2s;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .am-call-link:hover { color: #FFFDD0; }

        @media (min-width: 1340px) {
          .am-call-link { display: inline-flex; }
        }

        /* ── Hamburger — fixed top-right, independent of the nav group ── */
        .am-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: linear-gradient(135deg, rgba(11,38,46,0.92), rgba(0,21,30,0.92));
          border: 1px solid rgba(255,253,208,0.22);
          border-radius: 999px;
          cursor: pointer;
          padding: 14px;
          flex-shrink: 0;
          position: fixed;
          top: 20px;
          right: 4%;
          z-index: 1001;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 10px 30px rgba(0,21,30,.28), 0 0 0 1px rgba(255,253,208,0.04);
          transition: transform .35s ease, opacity .35s ease;
        }
        .am-hamburger.is-hidden {
          transform: translateY(-140%);
          opacity: 0;
          pointer-events: none;
        }
        .am-hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #FFFDD0;
          border-radius: 2px;
          transition: transform .3s ease, opacity .3s ease;
          transform-origin: center;
        }
        .am-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .am-hamburger.open span:nth-child(2) { opacity: 0; }
        .am-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        @media (max-width: 480px) {
          .am-hamburger { top: 14px; right: 5%; padding: 11px; }
        }

        /* ── Mobile drawer ── */
        .am-mobile-drawer {
          position: fixed;
          top: ${NAV_H}px;
          left: 0; right: 0;
          background: #000e15;
          border-top: 1px solid rgba(255,253,208,0.08);
          z-index: 999;
          padding: 12px 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transform: translateY(-10px);
          opacity: 0;
          pointer-events: none;
          transition: transform .28s ease, opacity .28s ease;
          overflow-y: auto;
          max-height: calc(100dvh - ${NAV_H}px);
        }
        .am-mobile-drawer.open {
          transform: translateY(0);
          opacity: 1;
          pointer-events: all;
        }
        .am-mob-link {
          display: block;
          padding: 11px 16px;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          color: rgba(255,253,208,0.6);
          transition: background .2s, color .2s;
        }
        .am-mob-link:hover {
          background: rgba(255,253,208,0.06);
          color: #FFFDD0;
        }
        .am-mob-link.active {
          background: rgba(255,253,208,0.1);
          color: #FFFDD0;
        }
        .am-mob-divider {
          height: 1px;
          background: rgba(255,253,208,0.07);
          margin: 8px 0;
        }
        .am-mob-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: linear-gradient(135deg, #FFFDD0, #e8e4a8);
          color: #00151e;
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 12px 20px;
          border-radius: 999px;
          margin-top: 8px;
          transition: transform .15s;
        }
        .am-mob-cta:hover { transform: translateY(-1px); }
        .am-mob-wa {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #25D366;
          color: #fff;
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 12px 20px;
          border-radius: 999px;
          margin-top: 6px;
          transition: background .2s;
        }
        .am-mob-wa:hover { background: #1da851; }
        .am-mob-call {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: rgba(255,253,208,0.55);
          font-size: 0.78rem;
          font-weight: 600;
          text-decoration: none;
          padding: 10px;
          margin-top: 2px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: color .2s;
        }
        .am-mob-call:hover { color: #FFFDD0; }

        /* ── Backdrop ── */
        .am-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,21,30,0.3);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 998;
        }

        /* ── Responsive breakpoints ──
           Pill nav can scroll horizontally now, so it stays visible longer.
           It only fully hands off to the hamburger drawer below 640px,
           where there's not enough width for the right-aligned nav group +
           fixed logo + hamburger to coexist without colliding. */
        @media (max-width: 640px) {
          .am-pill-nav      { display: none !important; }
          .am-nav-float     { display: none !important; }
          .am-hamburger     { display: flex !important; }
        }
      `}</style>

      {/* ── Fixed logo, top-left, independent of the right-aligned nav group ── */}
      <div className={`am-logo-fixed${hidden ? " is-hidden" : ""}`}>
        <Link
          to="/"
          className="am-logo-link"
          aria-label="The Aadhira Mobiles — home"
        >
          <img src={logo} alt="The Aadhira Mobiles" className="am-logo-img" />
        </Link>
      </div>

      {/* ── Nav row: pill nav truly centered, Call Now + Book Pickup
          grouped and pinned to the right edge ── */}
      <div
        className={`am-nav-float${hidden ? " is-hidden" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="am-pill-nav">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`am-pill-link ${
                activeLink === link.label ? "active" : ""
              }`}
              onClick={() => setActiveLink(link.label)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="am-nav-right-group">
          <a href={CALL_URL} className="am-call-link">
            <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
            </svg>
            Call Now
          </a>

          <Link to="/book" className="am-cta-btn">
            Book Pickup
            <span className="am-cta-icon">
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                <path
                  d="M.6 4.6h10m-4-4 4 4-4 4"
                  stroke="#FFFDD0"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      {/* ── Hamburger (mobile), fixed top-right ── */}
      <button
        className={`am-hamburger${menuOpen ? " open" : ""}${
          hidden && !menuOpen ? " is-hidden" : ""
        }`}
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      {/* ── Mobile Drawer ── */}
      <div
        className={`am-mobile-drawer${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={`am-mob-link ${
              activeLink === link.label ? "active" : ""
            }`}
            onClick={() => {
              setActiveLink(link.label);
              setMenuOpen(false);
            }}
          >
            {link.label}
          </a>
        ))}

        <div className="am-mob-divider" />

        <Link
          to="/book"
          className="am-mob-cta"
          onClick={() => setMenuOpen(false)}
        >
          Book Pickup
          <span
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: "#00151e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="11" height="9" viewBox="0 0 12 10" fill="none">
              <path
                d="M.6 4.6h10m-4-4 4 4-4 4"
                stroke="#FFFDD0"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>

        <a
          href={WHATSAPP_URL}
          className="am-mob-wa"
          target="_blank"
          rel="noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          WhatsApp Us
        </a>

        <a
          href={CALL_URL}
          className="am-mob-call"
          onClick={() => setMenuOpen(false)}
        >
          <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
          </svg>
          Call Now
        </a>
      </div>

      {/* ── Backdrop ── */}
      {menuOpen && (
        <div
          className="am-backdrop"
          role="presentation"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
