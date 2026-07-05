// Real customer reviews from The Aadhira Mobiles' Google Business Profile.
// Source: https://www.google.com/maps (Google Business reviews)
// Names, ratings, and dates are exactly as posted by customers.
// Minor punctuation/spacing cleanup only — wording is unchanged.

const testimonials = [
  {
    name: "Narbath Singh J",
    date: "8 Nov 2024",
    rating: 5,
    avatar: "NS",
    review:
      "Perfect place to purchase mobile accessories. Super fast repair service.",
    avatarColor: "#e11d48",
  },
  {
    name: "Sowmiya A",
    date: "22 Mar 2025",
    rating: 5,
    avatar: "SA",
    review:
      "Good offer and good price. Good approach to customers — the best discount price!",
    avatarColor: "#2563eb",
  },
  {
    name: "Karthick SK",
    date: "13 Mar 2025",
    rating: 5,
    avatar: "KS",
    review:
      "Best experience buying a used mobile. Accessories collection has the best price and best quality.",
    avatarColor: "#7c3aed",
  },
  {
    name: "Ranjith R",
    date: "13 Mar 2025",
    rating: 5,
    avatar: "RR",
    review: "Very good technical service, affordable price for accessories.",
    avatarColor: "#0d9488",
  },
  {
    name: "Karthick Dinku",
    date: "24 Jan 2025",
    rating: 5,
    avatar: "KD",
    review:
      "It was very pleasant that they addressed my concern and rectified it immediately. Thank you for your service, which is good.",
    avatarColor: "#d97706",
  },
  {
    name: "Ashok Kumar",
    date: "13 Jan 2025",
    rating: 5,
    avatar: "AK",
    review:
      "Perfect place for mobile service, and for buying second-hand phones at a good price. Genuine person.",
    avatarColor: "#00151e",
  },
];

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// Google "G" logo badge — shown on every card to indicate the source
function GoogleBadge() {
  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg shrink-0"
      style={{ background: "rgba(0,21,30,0.05)" }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.07 5.07 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07L5.84 9.91C6.71 7.31 9.14 5.38 12 5.38z"
        />
      </svg>
      <span
        className="text-[10px] font-semibold"
        style={{ color: "rgba(0,21,30,0.5)" }}
      >
        Google
      </span>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding overflow-hidden"
      style={{ background: "#FFFDD0" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span
            className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide"
            style={{ background: "rgba(0,21,30,0.1)", color: "#00151e" }}
          >
            CUSTOMER REVIEWS
          </span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle mx-auto text-center">
            Real reviews from real customers on our Google Business Profile.
          </p>

          {/* Rating summary badge */}
          <div
            className="inline-flex items-center gap-3 mt-5 rounded-2xl px-5 py-3 shadow-sm"
            style={{
              background: "#fff",
              border: "1px solid rgba(0,21,30,0.15)",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="shrink-0"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.07 5.07 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07L5.84 9.91C6.71 7.31 9.14 5.38 12 5.38z"
              />
            </svg>
            <Stars />
            <span className="font-bold text-lg" style={{ color: "#00151e" }}>
              5.0
            </span>
            <span className="text-sm" style={{ color: "rgba(0,21,30,0.55)" }}>
              Google rating
            </span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="reveal rounded-2xl p-5 border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              style={{
                background: "#fff",
                borderColor: "rgba(0,21,30,0.12)",
                transitionDelay: `${i * 0.07}s`,
              }}
            >
              {/* Top row: quote icon + Google badge */}
              <div className="flex items-start justify-between mb-3">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  style={{ color: "rgba(0,21,30,0.18)" }}
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <GoogleBadge />
              </div>

              {/* Review text */}
              <p
                className="text-sm leading-relaxed mb-4 flex-1"
                style={{ color: "rgba(0,21,30,0.75)" }}
              >
                {t.review}
              </p>

              {/* Footer: avatar, name, date, stars */}
              <div
                className="pt-3"
                style={{ borderTop: "1px solid rgba(0,21,30,0.1)" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                    style={{ background: t.avatarColor }}
                  >
                    {t.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-semibold text-sm truncate"
                      style={{ color: "#00151e" }}
                    >
                      {t.name}
                    </div>
                    <div
                      className="text-xs truncate"
                      style={{ color: "rgba(0,21,30,0.5)" }}
                    >
                      {t.date}
                    </div>
                  </div>
                  <Stars count={t.rating} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Link to leave a review */}
        <div className="text-center mt-10 reveal">
          <a
            href="https://www.google.com/maps/contrib/109950030571249520184/reviews?hl=en-GB"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
            style={{ color: "#0d6e8a" }}
          >
            See all reviews on Google
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
