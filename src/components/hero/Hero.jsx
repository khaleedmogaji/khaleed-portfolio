import { MapPin } from "lucide-react";
import IdentityNetwork from "./IdentityNetwork";
import DocsTypingHeadline from "./DocsTypingHeadline";

export default function Hero() {
  return <section className="portfolio-hero premium-hero">
    <div className="premium-hero-inner">
      <div className="premium-intro">
        <p className="premium-hero-greeting">Hi, I'm Khaleed</p>
        <DocsTypingHeadline />
        <p className="premium-description">I design digital products that balance user needs, business goals and technology to solve real problems.</p>
        <p className="premium-hero-availability"><MapPin className="premium-hero-location-icon" size={15} aria-hidden="true" />Lagos, Nigeria · Open to opportunities</p>
      </div>
      <IdentityNetwork />
    </div>
    <div className="premium-hero-bottom"><span>SELECTED WORK</span><span>SCROLL TO EXPLORE ↓</span></div>
  </section>;
}
