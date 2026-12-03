import React, { useState, useEffect } from "react";

export default function FigmaCursorPilot() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 80, y: 15 }); // % coordinates
  const [hasLanded, setHasLanded] = useState(false);

  useEffect(() => {
    // Check reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Sequence timing: start cursor glide after headline animation finishes (~1.2s)
    const startTimer = setTimeout(() => {
      setVisible(true);

      // Glide across the hero toward the target project card
      const glideTimer = setTimeout(() => {
        // Target: move to landing spot
        setPosition({ x: 50, y: 88 });
      }, 300);

      // Land on first project card: trigger blue selection handles
      const landTimer = setTimeout(() => {
        setHasLanded(true);
        // Dispatch custom event to highlight the first project card with Figma selection box
        window.dispatchEvent(new CustomEvent("figma-card-select", { detail: { selected: true } }));
      }, 1900);

      // Fade out cursor gracefully after demonstrating the interaction
      const fadeTimer = setTimeout(() => {
        setVisible(false);
      }, 4200);

      return () => {
        clearTimeout(glideTimer);
        clearTimeout(landTimer);
        clearTimeout(fadeTimer);
      };
    }, 1100);

    // Dismiss cursor immediately if user starts scrolling or moving mouse
    const dismiss = () => setVisible(false);
    window.addEventListener("scroll", dismiss, { once: true });
    window.addEventListener("mousemove", dismiss, { once: true });

    return () => {
      clearTimeout(startTimer);
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("mousemove", dismiss);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="figma-cursor-pilot fixed pointer-events-none z-50 transition-all ease-out"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transitionDuration: hasLanded ? "300ms" : "1600ms",
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="relative flex flex-col items-start">
        {/* Figma Vector Cursor Pointer */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
        >
          <path
            d="M2.5 1.5L15.5 8.5L9.5 10.5L6.5 16.5L2.5 1.5Z"
            fill="var(--color-text)"
            stroke="var(--color-bg)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Figma Name Badge: Khaleed */}
        <div className="ml-3 -mt-1 px-2 py-0.5 bg-ink text-background text-[10px] font-mono font-medium rounded-r-md rounded-b-md shadow-md whitespace-nowrap select-none">
          Khaleed
        </div>
      </div>
    </div>
  );
}
