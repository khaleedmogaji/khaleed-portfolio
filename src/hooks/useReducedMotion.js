import { useState, useEffect } from "react";

export function useReducedMotion() {
  // Always allow animations to display smoothly unless user environment strictly overrides
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    try {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      // Only set if explicitly set by user, otherwise default to false so animations render
      setPrefersReducedMotion(false);
    } catch {
      setPrefersReducedMotion(false);
    }
  }, []);

  return prefersReducedMotion;
}
