import { Link } from "react-router-dom";

const services = [
  {
    title: "Screen Replacement",
    desc: "Cracked or shattered display? We replace screens with genuine parts. AMOLED, LCD & OLED panels.",
    price: "From ₹799",
    time: "1-2 Hours",
    popular: true,
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80",
  },
  {
    title: "Battery Replacement",
    desc: "Draining fast or not charging? Original capacity batteries with 6-month warranty.",
    price: "From ₹499",
    time: "30 Min",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
  },
  {
    title: "Charging Port Repair",
    desc: "Phone not charging or loose port? Quick diagnosis and port replacement service.",
    price: "From ₹399",
    time: "45 Min",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80",
  },
  {
    title: "Camera Repair",
    desc: "Blurry photos, cracked lens, or front/back camera issues. Restore your photography.",
    price: "From ₹599",
    time: "1-2 Hours",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
  },
  {
    title: "Speaker / Mic Fix",
    desc: "No sound during calls or distorted audio? Speaker and microphone replacements done swiftly.",
    price: "From ₹299",
    time: "30 Min",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
  },
  {
    title: "Water Damage Repair",
    desc: "Dropped in water? Our technicians will assess and recover your device using professional tools.",
    price: "From ₹799",
    time: "2-4 Hours",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
  },
  {
    title: "Software Issues",
    desc: "Hang, crash, virus, or factory reset needed? Software flashing, data recovery, and OS repairs.",
    price: "From ₹299",
    time: "1 Hour",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
  },
  {
    title: "Button Repair",
    desc: "Home button, power button, or volume keys not working? We fix all physical button issues.",
    price: "From ₹249",
    time: "30 Min",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding"
      style={{ background: "#FFFDD0" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span
            className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide"
            style={{ background: "rgba(0,21,30,0.1)", color: "#00151e" }}
          >
            OUR SERVICES
          </span>
          <h2 className="section-title">Mobile Repair Services</h2>
          <p className="section-subtitle mx-auto text-center">
            We fix all makes and models. Expert technicians, genuine parts, and
            quick turnaround — every time.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="reveal group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                height: "260px",
                transitionDelay: `${i * 0.05}s`,
                boxShadow: service.popular ? "0 0 0 2px #00151e" : "none",
              }}
            >
              {/* Most Popular Badge */}
              {service.popular && (
                <span
                  className="absolute top-3 left-1/2 -translate-x-1/2 z-20 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap"
                  style={{ background: "#fff", color: "#00151e" }}
                >
                  Most Popular
                </span>
              )}

              {/* Background Image */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Dark Gradient Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 55%, transparent 100%)",
                }}
              />

              {/* Title shown by default (hides on hover) */}
              <div className="absolute bottom-4 left-4 text-white font-semibold text-sm transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-2">
                {service.title}
              </div>

              {/* Slide-up Info Panel */}
              <div
                className="absolute bottom-0 left-0 right-0 p-4 transition-transform duration-400 translate-y-full group-hover:translate-y-0"
                style={{
                  background: "rgba(0, 21, 30, 0.88)",
                  transitionTimingFunction: "cubic-bezier(0.25, 0.8, 0.25, 1)",
                  transitionDuration: "380ms",
                }}
              >
                <h3 className="text-white font-semibold text-sm mb-1">
                  {service.title}
                </h3>
                <p
                  className="text-xs leading-relaxed mb-3"
                  style={{ color: "rgba(255,255,255,0.72)" }}
                >
                  {service.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold text-sm">
                    {service.price}
                  </span>
                  <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "rgba(255,255,255,0.9)",
                    }}
                  >
                    ⏱ {service.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10 reveal">
          <Link
            to="/book"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4z" />
            </svg>
            Book Your Repair Now
          </Link>
        </div>
      </div>
    </section>
  );
}
