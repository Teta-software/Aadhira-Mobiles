import CircularGallery from "./CircularGallery";

// Vite-imported image URLs — these resolve correctly at build time
import samsungImg from "../../assets/phones/samsung.png";
import oneplusImg from "../../assets/phones/oneplus.png";
import xiaomiImg from "../../assets/phones/xiaomi.png";
import oppoImg from "../../assets/phones/oppo.png";
import vivoImg from "../../assets/phones/vivo.png";
import realmeImg from "../../assets/phones/realme.png";
import motoImg from "../../assets/phones/moto.png";
import technoImg from "../../assets/phones/techno.png";
import nothingImg from "../../assets/phones/nothing.png";
import googleImg from "../../assets/phones/google.png";
import infinixImg from "../../assets/phones/infinix.png";
import lavaImg from "../../assets/phones/lava.png";
import iphoneImg from "../../assets/phones/iphone.png";

const brands = [
  { label: "Apple iPhone", image: iphoneImg },
  { label: "Samsung", image: samsungImg },
  { label: "OnePlus", image: oneplusImg },
  { label: "Xiaomi", image: xiaomiImg },
  { label: "OPPO", image: oppoImg },
  { label: "Vivo", image: vivoImg },
  { label: "Realme", image: realmeImg },
  { label: "Motorola", image: motoImg },
  { label: "Techno", image: technoImg },
  { label: "Nothing Phone", image: nothingImg },
  { label: "Google Pixel", image: googleImg },
  { label: "Infinix", image: infinixImg },
  { label: "Lava", image: lavaImg },
];

export default function Brands() {
  return (
    <section
      id="brands"
      className="section-padding"
      style={{ background: "#FFFDD0" }}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 reveal">
          <span
            className="inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide"
            style={{ background: "rgba(0,21,30,0.1)", color: "#00151e" }}
          >
            BRANDS WE REPAIR
          </span>
          <h2 className="section-title">All Major Brands Covered</h2>
          <p className="section-subtitle mx-auto text-center">
            From flagship iPhones to budget Androids — our technicians are
            trained on every major brand.
          </p>
        </div>
      </div>

      {/* Circular Gallery */}
      <div style={{ width: "100%", height: "420px", position: "relative" }}>
        <CircularGallery
          items={brands}
          bend={1}
          borderRadius={0.07}
          scrollSpeed={2}
          scrollEase={0.06}
        />
        <p
          className="text-center text-xs absolute bottom-2 left-0 right-0 pointer-events-none"
          style={{ color: "rgba(0,21,30,0.4)" }}
        >
          ← Drag to explore →
        </p>
      </div>

      {/* Footer note */}
      <div className="max-w-7xl mx-auto">
        <p
          className="text-center text-sm mt-4 reveal"
          style={{ color: "rgba(0,21,30,0.6)" }}
        >
          Don't see your brand? We repair all smartphones.{" "}
          <a
            href="https://wa.me/919876543210"
            className="underline font-medium transition-colors"
            style={{ color: "#00151e" }}
          >
            Ask us on WhatsApp →
          </a>
        </p>
      </div>
    </section>
  );
}
