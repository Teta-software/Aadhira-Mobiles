const galleryItems = [
  {
    label: "Screen Replacement",
    desc: "iPhone 14 cracked display → Crystal clear OLED",
    before:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
  },
  {
    label: "Battery Replacement",
    desc: "Samsung S21 swollen battery → 100% new capacity",
    before:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
  },
  {
    label: "Camera Repair",
    desc: "OnePlus blurry lens → Crystal clear shots restored",
    before:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1502920917128-1aa500764b5?w=600&q=80",
  },
  {
    label: "Charging Port Fix",
    desc: "Redmi no charge → Fast charging fully restored",
    before:
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80",
  },
  {
    label: "Water Damage Repair",
    desc: "Fully submerged device → Completely recovered",
    before:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
  },
  {
    label: "Software Optimization",
    desc: "Lagging & crashing phone → Smooth performance",
    before:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
    after:
      "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=600&q=80",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="section-padding bg-[#00080c] relative overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 reveal">
          <span
            className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide"
            style={{
              background: "rgba(255,255,255,0.07)",
              color: "rgba(255,253,208,0.8)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            RESULTS
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "#FFFDD0" }}
          >
            Before &amp; After Repairs
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "rgba(255,253,208,0.55)" }}
          >
            Real results from real repairs. See the transformation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryItems.map((item, i) => (
            <div
              key={item.label}
              className="reveal rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
              style={{
                background: "#00080c",
                border: "1px solid rgba(255,255,255,0.07)",
                transitionDelay: `${i * 0.06}s`,
              }}
            >
              {/* Before / After Images */}
              <div className="relative flex" style={{ height: "200px" }}>
                {/* Before */}
                <img
                  src={item.before}
                  alt={`${item.label} before`}
                  className="w-1/2 h-full object-cover"
                />
                {/* After */}
                <img
                  src={item.after}
                  alt={`${item.label} after`}
                  className="w-1/2 h-full object-cover"
                />

                {/* Colour tints */}
                <div
                  className="absolute inset-y-0 left-0 w-1/2 pointer-events-none"
                  style={{ background: "rgba(180,30,30,0.2)" }}
                />
                <div
                  className="absolute inset-y-0 right-0 w-1/2 pointer-events-none"
                  style={{ background: "rgba(0,180,90,0.1)" }}
                />

                {/* Pills */}
                <span
                  className="absolute top-2.5 left-2.5 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full"
                  style={{
                    background: "rgba(200,40,40,0.85)",
                    letterSpacing: "0.05em",
                  }}
                >
                  Before
                </span>
                <span
                  className="absolute top-2.5 right-2.5 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full"
                  style={{
                    background: "rgba(15,110,86,0.9)",
                    letterSpacing: "0.05em",
                  }}
                >
                  After
                </span>

                {/* Arrow divider */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex items-center z-10">
                  <div
                    className="w-7 h-7 bg-white rounded-full flex items-center justify-center"
                    style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="#00151e"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="px-4 py-3.5">
                <h3
                  className="font-semibold text-sm mb-1"
                  style={{ color: "#fff" }}
                >
                  {item.label}
                </h3>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
