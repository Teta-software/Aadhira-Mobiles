import { useState } from "react";

const faqs = [
  {
    q: "How does the home pickup service work?",
    a: "Book online or WhatsApp us. Our technician comes to your doorstep, repairs it at our workshop, and returns it — all within the same day for most repairs.",
  },
  {
    q: "How long does a typical repair take?",
    a: "Most repairs like screen, battery, and charging port are done within 1-2 hours. Complex issues like water damage may take up to 24 hours. We always inform you upfront.",
  },
  {
    q: "Do you use genuine parts?",
    a: "Yes, we use OEM-grade and original manufacturer parts only. All repairs are backed by our 90-day service warranty.",
  },
  {
    q: "Is my data safe when you take my phone?",
    a: "Absolutely. Our technicians are trained to work on hardware without touching your files or apps. We recommend backing up before handing over, just to be safe.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash, UPI (GPay, PhonePe, Paytm), and bank transfers. Payment is collected only after the repair is done and you are satisfied.",
  },
];

function FAQItem({ q, a, open, onClick }) {
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        border: `1px solid ${open ? "#00151e" : "rgba(0,21,30,0.15)"}`,
        boxShadow: open ? "0 4px 20px rgba(0,21,30,0.1)" : "none",
      }}
    >
      <button
        className="w-full flex items-center justify-between p-5 text-left transition-colors"
        style={{ background: open ? "rgba(0,21,30,0.04)" : "#fff" }}
        onClick={onClick}
      >
        <span
          className="font-semibold text-sm md:text-base pr-4 leading-snug"
          style={{ color: "#00151e" }}
        >
          {q}
        </span>
        <span
          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
          style={{
            background: open ? "#00151e" : "rgba(0,21,30,0.1)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          <svg
            className="w-4 h-4"
            fill={open ? "#FFFDD0" : "#00151e"}
            viewBox="0 0 24 24"
          >
            <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-48" : "max-h-0"
        }`}
      >
        <p
          className="px-5 pb-5 text-sm leading-relaxed"
          style={{ background: "#fff", color: "rgba(0,21,30,0.65)" }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="section-padding"
      style={{ background: "#FFFDD0" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 reveal">
          <span
            className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide"
            style={{ background: "rgba(0,21,30,0.1)", color: "#00151e" }}
          >
            FAQ
          </span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle mx-auto text-center">
            Everything you need to know about our repair service.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="reveal"
              style={{ transitionDelay: `${i * 0.04}s` }}
            >
              <FAQItem
                q={faq.q}
                a={faq.a}
                open={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
