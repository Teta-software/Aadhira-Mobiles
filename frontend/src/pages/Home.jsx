import { useEffect, useRef } from "react";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import HomePickup from "../components/home/HomePickup";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Brands from "../components/home/Brands";
import Testimonials from "../components/home/Testimonials";
import Coverage from "../components/home/Coverage";
import FAQ from "../components/home/FAQ";
import Contact from "../components/home/Contact";
import HowItWorksSection from "../components/home/HowItWorksSection";

export default function Home() {
  const bodyRef = useRef(null);

  useEffect(() => {
    // Intersection observer for scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right"
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={bodyRef}>
      <Hero />
      <Services />
      <HomePickup />
      <WhyChooseUs />
      <Brands />
      <HowItWorksSection />
      <Testimonials />
      <Coverage />
      <FAQ />
      <Contact />
    </main>
  );
}
