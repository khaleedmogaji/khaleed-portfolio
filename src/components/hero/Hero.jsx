import { useRef } from "react";
import { MapPin } from "lucide-react";
import KMExperience from "./KMExperience";
import { useScrollReveal } from "../../hooks/useScrollReveal";

export default function Hero() {
  const heroRef = useRef(null);
  useScrollReveal(heroRef);

  return <section ref={heroRef} className="portfolio-hero premium-hero">
    <div className="premium-hero-inner">
      <div className="premium-intro">
        <p className="premium-hero-greeting" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>Hi, I'm Khaleed</p>
        <h1 className="premium-headline" data-scroll-reveal style={{ "--reveal-delay": "65ms" }}>A Product Designer building digital products that solve real user and business problems.</h1>
        <p className="premium-description" data-scroll-reveal style={{ "--reveal-delay": "130ms" }}>I turn product requirements and user challenges into thoughtful user journeys, high‑fidelity interfaces and interactive prototypes.</p>
        <p className="premium-hero-availability" data-scroll-reveal style={{ "--reveal-delay": "195ms" }}><MapPin className="premium-hero-location-icon" size={15} aria-hidden="true" />Lagos, Nigeria · Open to opportunities</p>
      </div>
      <div className="premium-hero-visual" data-scroll-reveal style={{ "--reveal-delay": "250ms" }}><KMExperience /></div>
    </div>
  </section>;
}
