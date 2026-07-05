import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BookingForm from '../components/booking/BookingForm';
import { SHOP_CONFIG, CALL_URL, WHATSAPP_URL } from '../data/config';

const trustPoints = [
  { icon: '🛡️', text: 'Brand Warranty' },
  { icon: '⚡', text: 'Same Day Repair' },
  { icon: '💰', text: 'No Hidden Charges' },
  { icon: '🔩', text: 'Genuine Parts' },
];

export default function BookPickup() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = 'Book Pickup – The Aadhira Mobiles';
  }, []);

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-[#000a0f] to-[#00080c] pt-28 pb-14 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{backgroundImage:'radial-gradient(circle, #a0c4a8 1px, transparent 1px)', backgroundSize:'28px 28px'}} />
        <div className="max-w-4xl mx-auto text-center relative">
          <Link to="/" className="inline-flex items-center gap-2 text-cream-400 hover:text-cream-200 text-sm mb-5 transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
            Back to Home
          </Link>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-cream-100 mb-4">
            Book Your Repair
          </h1>
          <p className="text-cream-300 text-lg max-w-xl mx-auto mb-6">
            Fill in the details below and we'll open WhatsApp with your booking ready to send.
          </p>
          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 justify-center">
            {trustPoints.map((t) => (
              <span key={t.text} className="glass text-cream-300 text-sm px-3 py-1.5 rounded-full">
                {t.icon} {t.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Form + Sidebar */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 grid lg:grid-cols-3 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-2">
          <BookingForm />
        </div>

        {/* Sidebar */}
        <div className="space-y-5 lg:sticky lg:top-24">
          {/* Contact Card */}
          <div className="bg-white rounded-2xl p-5 border border-cream-200 shadow-sm">
            <h3 className="font-semibold text-[#00151e] text-base mb-4">Need Help Booking?</h3>
            <div className="space-y-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"
                className="flex items-center gap-3 p-3 bg-green-50 hover:bg-green-100 rounded-xl transition-colors">
                <div className="w-9 h-9 bg-[#25D366] rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-green-800 font-semibold text-sm">WhatsApp Us</div>
                  <div className="text-green-600 text-xs">Fastest response</div>
                </div>
              </a>
              <a href={CALL_URL}
                className="flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors">
                <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-blue-800 font-semibold text-sm">Call Us</div>
                  <div className="text-blue-600 text-xs">{SHOP_CONFIG.phone}</div>
                </div>
              </a>
            </div>
          </div>

          {/* Shop Hours */}
          <div className="bg-white rounded-2xl p-5 border border-cream-200 shadow-sm">
            <h3 className="font-semibold text-[#00151e] text-base mb-3">🕐 Shop Hours</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[rgba(0,21,30,0.75)]">Mon – Sat</span>
                <span className="text-[#00151e] font-medium">{SHOP_CONFIG.hours.weekdays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[rgba(0,21,30,0.75)]">Sunday</span>
                <span className="text-[#00151e] font-medium">{SHOP_CONFIG.hours.sunday}</span>
              </div>
            </div>
          </div>

          {/* What happens next */}
          <div className="bg-[#e0f4f8] rounded-2xl p-5 border border-[rgba(0,21,30,0.1)]">
            <h3 className="font-semibold text-[#00151e] text-sm mb-3">📋 What Happens Next?</h3>
            <ol className="space-y-2">
              {[
                'You submit the form via WhatsApp',
                'We confirm your booking within 15 min',
                'Technician arrives at your doorstep',
                'Device repaired & returned same day',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[rgba(0,21,30,0.75)]">
                  <span className="w-5 h-5 bg-[#00151e] rounded-full text-white flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
