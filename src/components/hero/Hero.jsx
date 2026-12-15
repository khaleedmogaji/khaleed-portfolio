import { useRef } from "react";
import { MapPin } from "lucide-react";
import AnimatedHeroTitle from "./AnimatedHeroTitle";
import { useScrollReveal } from "../../hooks/useScrollReveal";

export default function Hero() {
  const heroRef = useRef(null);
  useScrollReveal(heroRef);

  return <section ref={heroRef} className="portfolio-hero premium-hero">
    <div className="premium-hero-inner">
      <div className="premium-intro" data-scroll-reveal>
        <p className="premium-hero-greeting">Hi, I'm Khaleed</p>
        <AnimatedHeroTitle />
        <p className="premium-description">I design digital products that balance user needs, business goals and technology to solve real problems.</p>
        <p className="premium-hero-availability"><MapPin className="premium-hero-location-icon" size={15} aria-hidden="true" />Lagos, Nigeria · Open to opportunities</p>
      </div>
    </div>
  </section>;
}
