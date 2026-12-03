import React from "react";
import SectionLabel from "../ui/SectionLabel";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 border-b border-subtle scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
        <SectionLabel
          initial="K"
          category="Product Design"
          number="02"
          title="About Me"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Left Column: Bold Editorial Thesis */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-light leading-snug tracking-tight text-ink">
              Design is not merely how a system looks — it is how thoughtfully a problem has been understood and resolved.
            </h3>
            
            <div className="mt-8 pt-6 border-t border-subtle space-y-3 text-xs sm:text-sm text-muted">
              <div>
                <span className="text-ink font-medium uppercase tracking-wider block text-[11px]">Primary Focus</span>
                <span>Product Design, Systems Architecture, UX Strategy</span>
              </div>
              <div>
                <span className="text-ink font-medium uppercase tracking-wider block text-[11px]">Academic Background</span>
                <span>B.Sc. Computer Science Graduate</span>
              </div>
              <div>
                <span className="text-ink font-medium uppercase tracking-wider block text-[11px]">Location & Availability</span>
                <span>Lagos, Nigeria — Open to Global Product Roles</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Copy */}
          <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-ink/80 leading-relaxed">
            <p>
              I am Khaleed Mogaji, a Product Designer with a foundational background in Computer Science. My approach to product design is shaped by two interconnected perspectives: deep empathy for user behavior and a pragmatic respect for technical feasibility.
            </p>
            <p>
              Having studied computer science, I view interfaces not as static canvases, but as living state machines. This understanding allows me to communicate effortlessly with engineering teams, design scalable design systems, and anticipate technical edge cases early in the design cycle.
            </p>
            <p>
              My design practice centers on clarity, restraint, and purpose. I avoid decorative clutter in favor of intentional hierarchy, meticulous typography, and robust interactions. Whether co-founding initiatives like Trudit or designing utility systems, my goal is to build products that are functionally effortless and intellectually memorable.
            </p>
            
            <div className="pt-4 flex items-center gap-4 text-xs tracking-widest2 uppercase text-muted">
              <span className="text-ink font-medium">— Authentic Craft</span>
              <span>•</span>
              <span>Systems Thinking</span>
              <span>•</span>
              <span>User Empathy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
