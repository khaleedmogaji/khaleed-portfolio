import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const TITLES = [
  "A Product Designer",
  "A UI/UX Designer",
  "A Computer Science Graduate",
];

export default function AnimatedHeroTitle() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTitle, setActiveTitle] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const interval = window.setInterval(() => {
      setActiveTitle(current => (current + 1) % TITLES.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <h1 className="premium-headline hero-title-heading" aria-live="off">
      <span className="hero-title-stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            className="hero-title-option"
            key={TITLES[activeTitle]}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: "easeInOut" }}
          >
            {TITLES[activeTitle]}
          </motion.span>
        </AnimatePresence>
      </span>
    </h1>
  );
}
