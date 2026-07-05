import { Link } from "react-router-dom";
import { SHOP_CONFIG, WHATSAPP_URL, CALL_URL } from "../../data/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#00151e", color: "#FFFDD0" }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
                style={{ background: "#FFFDD0" }}
              >
                <svg className="w-5 h-5" fill="#00151e" viewBox="0 0 24 24">
                  <path d="M17 2H7C5.9 2 5 2.9 5 4v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5-4H7V4h10v12z" />
                </svg>
              </div>
              <div>
                <div
                  className="font-bold text-base leading-tight"
                  style={{
                    color: "#FFFDD0",
                    fontFamily: '"Big John", Georgia, serif',
                  }}
                >
                  The Aadhira Mobiles
                </div>
                <div
                  className="text-xs leading-tight"
                  style={{ color: "rgba(255,253,208,0.55)" }}
                >
                  Professional Repair Service
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "rgba(255,253,208,0.6)" }}
            >
              Fast, reliable mobile repairs with home pickup across Chennai.
              Trusted by 1000+ happy customers.
            </p>
            <div className="flex gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: "#25D366" }}
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
              <a
                href={CALL_URL}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-opacity hover:opacity-80"
                style={{ background: "rgba(255,253,208,0.15)" }}
              >
                <svg className="w-4 h-4" fill="#FFFDD0" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-semibold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#FFFDD0" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Our Services", href: "/#services" },
                { label: "Home Pickup", href: "/#pickup" },
                { label: "How It Works", href: "/#process" },
                { label: "Service Areas", href: "/#coverage" },
                { label: "Book a Repair", href: "/book" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm flex items-center gap-2 transition-opacity hover:opacity-100"
                    style={{ color: "rgba(255,253,208,0.6)" }}
                  >
                    <span
                      className="w-1 h-1 rounded-full"
                      style={{ background: "rgba(255,253,208,0.4)" }}
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-semibold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#FFFDD0" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Screen Replacement",
                "Battery Replacement",
                "Charging Port Fix",
                "Camera Repair",
                "Water Damage",
                "Software Issues",
              ].map((s) => (
                <li key={s}>
                  <span
                    className="text-sm flex items-center gap-2"
                    style={{ color: "rgba(255,253,208,0.6)" }}
                  >
                    <span
                      className="w-1 h-1 rounded-full"
                      style={{ background: "rgba(255,253,208,0.4)" }}
                    />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-semibold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#FFFDD0" }}
            >
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0"
                  fill="rgba(255,253,208,0.5)"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(255,253,208,0.6)" }}
                >
                  {SHOP_CONFIG.address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="rgba(255,253,208,0.5)"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
                </svg>
                <a
                  href={CALL_URL}
                  className="text-sm hover:opacity-100 transition-opacity"
                  style={{ color: "rgba(255,253,208,0.6)" }}
                >
                  {SHOP_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="rgba(255,253,208,0.5)"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <a
                  href={`mailto:${SHOP_CONFIG.email}`}
                  className="text-sm hover:opacity-100 transition-opacity"
                  style={{ color: "rgba(255,253,208,0.6)" }}
                >
                  {SHOP_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0"
                  fill="rgba(255,253,208,0.5)"
                  viewBox="0 0 24 24"
                >
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l1.92 4.53 4.92.42-3.73 3.23L16.23 18z" />
                </svg>
                <div
                  className="text-sm"
                  style={{ color: "rgba(255,253,208,0.6)" }}
                >
                  <div>Mon–Sat: {SHOP_CONFIG.hours.weekdays}</div>
                  <div>Sun: {SHOP_CONFIG.hours.sunday}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,253,208,0.15)" }}
        >
          <p className="text-sm" style={{ color: "rgba(255,253,208,0.45)" }}>
            © {year} The Aadhira Mobiles. All rights reserved.
          </p>
          <p>Made with ❤️ in Chennai, Tamil Nadu</p>

          <a
            href="https://teta-software.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block font-semibold tracking-wide hover:underline"
            style={{ color: "#FFFDD0" }}
          >
            TETA SOFTWARE SOLUTIONS
          </a>
        </div>
      </div>
    </footer>
  );
}
