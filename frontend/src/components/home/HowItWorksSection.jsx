import { Link } from "react-router-dom";
import HowItWorksDemo from "../common/HowItWorksDemo";

const STEPS = [
  {
    num: "1",
    title: "Tell us about you",
    desc: "Your name and number — so we know who we're picking up from.",
  },
  {
    num: "2",
    title: "Tell us about your device",
    desc: "Brand, model, and what's wrong. Most issues are fixed within 90 minutes.",
  },
  {
    num: "3",
    title: "Pick a time that works",
    desc: "Home pickup or visit our shop — choose a slot that fits your day.",
  },
  {
    num: "4",
    title: "Share your pickup location",
    desc: "GPS auto-detect, search, or drop a pin. We cover up to 12 km from our shop.",
  },
];

export default function HowItWorksSection() {
  return (
    <>
      <style>{`
        .hiws-section {
          background: #00151e;
          padding: 80px 5% 90px;
        }
        .hiws-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }
        .hiws-eyebrow {
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #FFFDD0;
          opacity: 0.7;
          margin-bottom: 14px;
        }
        .hiws-heading {
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 800;
          color: #FFFDD0;
          line-height: 1.2;
          margin-bottom: 16px;
        }
        .hiws-sub {
          font-size: 0.95rem;
          color: rgba(255,253,208,0.65);
          line-height: 1.6;
          margin-bottom: 36px;
          max-width: 460px;
        }
        .hiws-steps {
          display: flex;
          flex-direction: column;
          gap: 22px;
          margin-bottom: 36px;
        }
        .hiws-step {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }
        .hiws-step-num {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,253,208,0.1);
          border: 1px solid rgba(255,253,208,0.25);
          color: #FFFDD0;
          font-size: 0.8rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .hiws-step-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #FFFDD0;
          margin-bottom: 4px;
        }
        .hiws-step-desc {
          font-size: 0.82rem;
          color: rgba(255,253,208,0.55);
          line-height: 1.5;
        }
        .hiws-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #FFFDD0, #e8e4a8);
          color: #00151e;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 14px 24px;
          border-radius: 999px;
          transition: transform .15s, box-shadow .2s;
        }
        .hiws-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(255,253,208,0.18);
        }
        @media (max-width: 900px) {
          .hiws-inner {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .hiws-sub { max-width: 100%; }
        }
      `}</style>

      <section className="hiws-section">
        <div className="hiws-inner">
          {/* Left — copy */}
          <div>
            <div className="hiws-eyebrow">How It Works</div>
            <h2 className="hiws-heading">
              Booking a repair takes less than a minute
            </h2>
            <p className="hiws-sub">
              No app to download, no waiting in line. Fill in a few details and
              we'll come to you — or you can drop by the shop.
            </p>

            <div className="hiws-steps">
              {STEPS.map((s) => (
                <div className="hiws-step" key={s.num}>
                  <span className="hiws-step-num">{s.num}</span>
                  <div>
                    <div className="hiws-step-title">{s.title}</div>
                    <div className="hiws-step-desc">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/book" className="hiws-cta">
              Book Your Pickup
            </Link>
          </div>

          {/* Right — animated demo */}
          <div>
            <HowItWorksDemo />
          </div>
        </div>
      </section>
    </>
  );
}
