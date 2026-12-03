import { useState, useEffect } from "react";

export function useActiveSection(sectionIds, offset = 200) {
  const [activeSection, setActiveSection] = useState("");
  const sectionKey = sectionIds.join("|");

  useEffect(() => {
    const visibleIds = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleIds.add(entry.target.id);
        else visibleIds.delete(entry.target.id);
      });

      const current = [...visibleIds]
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .sort((a, b) => Math.abs(a.getBoundingClientRect().top - offset) - Math.abs(b.getBoundingClientRect().top - offset))[0];

      setActiveSection(current?.id || "");
    }, {
      rootMargin: `-${Math.min(offset, 120)}px 0px -65% 0px`,
      threshold: 0,
    });

    sectionKey.split("|").forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [sectionKey, offset]);

  return activeSection;
}
