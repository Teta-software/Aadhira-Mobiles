import { Link } from 'react-router-dom';
import { SHOP_CONFIG } from '../../data/config';

const steps = [
  { icon: '📋', title: 'Book Online', desc: 'Fill our simple booking form with your device details and preferred time.' },
  { icon: '🚗', title: 'We Pick Up', desc: `Our technician arrives at your doorstep within ${SHOP_CONFIG.serviceRadius} KM range.` },
  { icon: '🔧', title: 'Expert Repair', desc: 'Your device is repaired using genuine parts by certified technicians.' },
  { icon: '🏠', title: 'We Deliver', desc: 'Your repaired phone is returned to your doorstep, good as new.' },
];

const perks = [
  '✅ Free pickup & drop within 12 KM',
  '✅ Real-time status updates via WhatsApp',
  '✅ Transparent pricing, no hidden charges',
  '✅ Certified & background-verified technicians',
  '✅ Same-day repair for most issues',
];

export default function HomePickup() {
  return (
    <section id="pickup" className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #00151e 0%, #000a0f 100%)' }}>
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(255,253,208,0.06)' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(255,253,208,0.04)' }} />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-12 reveal">
          <span className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide" style={{ background: 'rgba(255,253,208,0.12)', color: 'rgba(255,253,208,0.85)', border: '1px solid rgba(255,253,208,0.2)' }}>
            DOORSTEP SERVICE
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4" style={{ color: '#FFFDD0', fontFamily: '"Big John", Georgia, serif' }}>
            Home Pickup Service
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,253,208,0.65)' }}>
            No need to travel! We come to you, fix your phone, and return it — all at your convenience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="reveal rounded-2xl p-5 transition-all duration-300"
                style={{ background: 'rgba(255,253,208,0.07)', border: '1px solid rgba(255,253,208,0.12)', animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-3xl mb-3">{step.icon}</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#FFFDD0', color: '#00151e' }}>
                    {i + 1}
                  </span>
                  <h3 className="font-semibold text-base" style={{ color: '#FFFDD0' }}>{step.title}</h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,253,208,0.6)' }}>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="reveal-right">
            <div className="rounded-3xl p-7 mb-6" style={{ background: 'rgba(255,253,208,0.08)', border: '1px solid rgba(255,253,208,0.15)' }}>
              <h3 className="text-xl font-bold mb-5" style={{ color: '#FFFDD0', fontFamily: '"Big John", Georgia, serif' }}>Why Our Pickup Service?</h3>
              <ul className="space-y-3">
                {perks.map((perk) => (
                  <li key={perk} className="text-sm flex items-center gap-2" style={{ color: 'rgba(255,253,208,0.75)' }}>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-4 mb-5 flex items-center gap-4" style={{ background: 'rgba(255,253,208,0.08)', border: '1px solid rgba(255,253,208,0.15)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#FFFDD0' }}>
                <svg className="w-6 h-6" fill="#00151e" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <div>
                <div className="font-semibold text-sm" style={{ color: '#FFFDD0' }}>Service Radius: {SHOP_CONFIG.serviceRadius} KM</div>
                <div className="text-xs mt-0.5" style={{ color: 'rgba(255,253,208,0.55)' }}>Covering major areas of Chennai</div>
              </div>
            </div>

            <Link
              to="/book"
              className="w-full text-center flex items-center justify-center gap-2 py-4 text-base rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              style={{ background: '#FFFDD0', color: '#00151e' }}
            >
              🏠 Schedule Home Pickup
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
