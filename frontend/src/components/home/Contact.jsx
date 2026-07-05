import { SHOP_CONFIG, WHATSAPP_URL, CALL_URL } from '../../data/config';
import { Link } from 'react-router-dom';

const contactCards = [
  {
    icon: '📞',
    title: 'Call Us',
    value: SHOP_CONFIG.phone,
    sub: 'Everyday: 8:30 AM – 9:30 PM',
    href: CALL_URL,
    btnLabel: 'Call Now',
    btnStyle: { background: '#00151e', color: '#FFFDD0' },
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    value: 'Chat Instantly',
    sub: 'Fastest response',
    href: WHATSAPP_URL,
    btnLabel: 'Open WhatsApp',
    btnStyle: { background: '#25D366', color: '#fff' },
    external: true,
  },
  {
    icon: '✉️',
    title: 'Email',
    value: SHOP_CONFIG.email,
    sub: 'Reply within 24 hrs',
    href: `mailto:${SHOP_CONFIG.email}`,
    btnLabel: 'Send Email',
    btnStyle: { background: '#00151e', color: '#FFFDD0' },
  },
];

// Timing rows for the shop info card
const timingRows = [
  {
    icon: '🏪',
    label: 'Shop Walk-in',
    days: 'Everyday',
    time: SHOP_CONFIG.hours.weekdays,   // 8:30 AM – 9:30 PM
    highlight: false,
  },
  {
    icon: '🏠',
    label: 'Home Visit / Pickup',
    days: 'Everyday',
    time: '9:00 AM – 7:00 PM',
    highlight: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding" style={{ background: '#fff' }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span
            className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide"
            style={{ background: 'rgba(0,21,30,0.1)', color: '#00151e' }}
          >
            GET IN TOUCH
          </span>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle mx-auto text-center">
            Have a question or ready to book? Reach us through any of these channels.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {contactCards.map((card) => (
            <div
              key={card.title}
              className="reveal rounded-2xl p-6 border text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              style={{ background: '#FFFDD0', borderColor: 'rgba(0,21,30,0.15)' }}
            >
              <div className="text-4xl mb-3">{card.icon}</div>
              <h3 className="font-semibold text-base mb-1" style={{ color: '#00151e' }}>{card.title}</h3>
              <p className="text-sm mb-1" style={{ color: 'rgba(0,21,30,0.7)' }}>{card.value}</p>
              <p className="text-xs mb-4" style={{ color: 'rgba(0,21,30,0.5)' }}>{card.sub}</p>
              <a
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noreferrer' : undefined}
                className="inline-block px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                style={card.btnStyle}
              >
                {card.btnLabel}
              </a>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Address + Timings */}
          <div
            className="reveal rounded-2xl p-6 border space-y-5"
            style={{ background: '#FFFDD0', borderColor: 'rgba(0,21,30,0.15)' }}
          >
            {/* Address */}
            <div>
              <h3
                className="font-semibold text-base mb-3 flex items-center gap-2"
                style={{ color: '#00151e' }}
              >
                <span className="text-xl">🏪</span> Visit Our Shop
              </h3>
              <div className="flex items-start gap-3 text-sm" style={{ color: 'rgba(0,21,30,0.7)' }}>
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="#00151e" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>{SHOP_CONFIG.address}</span>
              </div>
            </div>

            {/* Divider */}
            <div style={{ borderTop: '1px solid rgba(0,21,30,0.1)' }} />

            {/* Timings */}
            <div>
              <h4
                className="font-semibold text-sm mb-3 flex items-center gap-2"
                style={{ color: '#00151e' }}
              >
                <svg className="w-4 h-4 shrink-0" fill="#00151e" viewBox="0 0 24 24">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
                </svg>
                Service Hours
              </h4>

              <div className="space-y-3">
                {timingRows.map((row) => (
                  <div
                    key={row.label}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                      row.highlight
                        ? 'bg-[#e0f4f8] border border-[#9fd8ea]'
                        : 'bg-white border border-[rgba(0,21,30,0.08)]'
                    }`}
                  >
                    <span className="text-xl shrink-0">{row.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-xs font-semibold"
                        style={{ color: row.highlight ? '#0d6e8a' : '#00151e' }}
                      >
                        {row.label}
                      </p>
                      <p className="text-xs" style={{ color: 'rgba(0,21,30,0.5)' }}>
                        {row.days}
                      </p>
                    </div>
                    <span
                      className="text-xs font-bold shrink-0"
                      style={{ color: row.highlight ? '#0d6e8a' : '#00151e' }}
                    >
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Home visit note */}
              <p className="text-xs mt-3 leading-relaxed" style={{ color: 'rgba(0,21,30,0.5)' }}>
                * Home visit / pickup bookings must be placed before <strong style={{ color: '#00151e' }}>6:00 PM</strong> to guarantee same-day service.
              </p>
            </div>
          </div>

          {/* Book CTA */}
          <div
            className="reveal rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-4"
            style={{ background: 'linear-gradient(135deg, #00151e, #000e14)' }}
          >
            <div className="text-4xl">🔧</div>
            <h3
              className="font-display text-xl font-bold"
              style={{ color: '#FFFDD0', fontFamily: '"Big John", Georgia, serif' }}
            >
              Ready to get your phone fixed?
            </h3>
            <p className="text-sm" style={{ color: 'rgba(255,253,208,0.7)' }}>
              Book a pickup now and we'll have your device repaired today.
            </p>

            {/* Timing reminder inside CTA */}
            <div className="w-full rounded-xl px-4 py-3 flex items-center gap-3" style={{ background: 'rgba(255,253,208,0.08)', border: '1px solid rgba(255,253,208,0.15)' }}>
              <span className="text-lg shrink-0">🏠</span>
              <div className="text-left">
                <p className="text-xs font-semibold" style={{ color: '#FFFDD0' }}>Home Pickup Hours</p>
                <p className="text-xs" style={{ color: 'rgba(255,253,208,0.6)' }}>Everyday · 9:00 AM – 7:00 PM</p>
              </div>
            </div>

            <Link
              to="/book"
              className="px-8 py-3 text-base w-full text-center rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ background: '#FFFDD0', color: '#00151e' }}
            >
              Book Pickup Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
