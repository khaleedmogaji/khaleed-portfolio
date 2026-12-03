import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function useScrollToSection() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollTo = useCallback((sectionId) => {
    const targetId = sectionId.replace("#", "");
    
    // If not on the homepage, first navigate home then scroll
    if (location.pathname !== "/") {
      navigate(`/#${targetId}`);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", `#${targetId}`);
    }
  }, [location.pathname, navigate]);

  return scrollTo;
}
