import { useEffect, useState } from "react";
import "./CaseStudyScrollProgress.css";

export default function CaseStudyScrollProgress({ contentSelector }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const content = document.querySelector(contentSelector);
    if (!content) return undefined;

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const contentTop = window.scrollY + content.getBoundingClientRect().top;
        const scrollableDistance = content.offsetHeight - window.innerHeight;
        const nextProgress = scrollableDistance <= 0
          ? 1
          : (window.scrollY - contentTop) / scrollableDistance;
        setProgress(Math.min(1, Math.max(0, nextProgress)));
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    const resizeObserver = new ResizeObserver(updateProgress);
    resizeObserver.observe(content);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      resizeObserver.disconnect();
    };
  }, [contentSelector]);

  return (
    <div
      className="case-study-scroll-progress"
      role="progressbar"
      aria-label="Case study reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
    >
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
