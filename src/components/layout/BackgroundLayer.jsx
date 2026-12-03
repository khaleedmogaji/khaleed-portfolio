import React from "react";

export default function BackgroundLayer({ isCaseStudy = false }) {
  const leftLetters = ["M", "O", "G", "A", "J", "I"];
  const rightLetters = ["K", "H", "A", "L", "E", "E", "D"];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0 flex justify-between px-3 sm:px-6 md:px-12 lg:px-16 overflow-hidden transition-opacity duration-700"
      style={{
        opacity: isCaseStudy ? 0.035 : 0.055,
      }}
    >
      {/* LEFT COLUMN: M O G A J I */}
      <div className="flex flex-col justify-between py-6 sm:py-10 md:py-14 h-full items-start">
        {leftLetters.map((letter, index) => (
          <span
            key={`mogaji-${index}`}
            className="font-display font-bold leading-none text-ink tracking-tight select-none transition-all duration-300"
            style={{
              fontSize: isCaseStudy
                ? "clamp(2.5rem, 7vw, 7.5rem)"
                : "clamp(3.2rem, 11vw, 12.5rem)",
              lineHeight: 0.85,
            }}
          >
            {letter}
          </span>
        ))}
      </div>

      {/* RIGHT COLUMN: K H A L E E D */}
      <div className="flex flex-col justify-between py-6 sm:py-10 md:py-14 h-full items-end">
        {rightLetters.map((letter, index) => (
          <span
            key={`khaleed-${index}`}
            className="font-display font-bold leading-none text-ink tracking-tight select-none transition-all duration-300"
            style={{
              fontSize: isCaseStudy
                ? "clamp(2.5rem, 7vw, 7.5rem)"
                : "clamp(3.2rem, 11vw, 12.5rem)",
              lineHeight: 0.85,
            }}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}
