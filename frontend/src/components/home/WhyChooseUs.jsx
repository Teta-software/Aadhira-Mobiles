export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="section-padding"
      style={{ background: "#fff" }}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="reveal rounded-3xl p-6 md:p-8"
          style={{ background: "linear-gradient(135deg, #00151e, #000e14)" }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: "1000+", l: "Happy Customers" },
              { n: "5 Years", l: "Experience" },
              { n: "50+", l: "Brands Repaired" },
              { n: "4.9/5", l: "Average Rating" },
            ].map((s) => (
              <div key={s.l}>
                <div
                  className="text-3xl font-bold mb-1"
                  style={{
                    color: "#FFFDD0",
                    fontFamily: '"Big John", Georgia, serif',
                  }}
                >
                  {s.n}
                </div>
                <div
                  className="text-sm"
                  style={{ color: "rgba(255,253,208,0.65)" }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
