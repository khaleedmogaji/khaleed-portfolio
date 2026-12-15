import React, { useCallback, useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, FileText, Layers3, Menu, UserRound, X } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import { useLocation, useNavigate } from "react-router-dom";
import ResumeSideDrawer from "../ui/ResumeSideDrawer";

const navItems = [
  { id: "work", label: "Work", Icon: Layers3 },
  { id: "about", label: "About", Icon: UserRound },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "resume", label: "Résumé", Icon: FileText, action: "resume" },
];
const mobileNavItems = navItems;

export default function Header({ onOpenResume }) {
  const navigate = useNavigate();
  const location = useLocation();
  const headerRef = useRef(null);
  const menuPanelRef = useRef(null);
  const menuButtonRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerHasFocus, setHeaderHasFocus] = useState(false);
  const [localResumeOpen, setLocalResumeOpen] = useState(false);
  const closeLocalResume = useCallback(() => setLocalResumeOpen(false), []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(totalHeight > 0 ? Math.min(Math.max(window.scrollY / totalHeight, 0), 1) : 0);
        ticking = false;
      });
      ticking = true;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMobileMenuOpen(false);
    if (restoreFocus) requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const handleResize = () => window.innerWidth >= 900 && setMobileMenuOpen(false);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const firstMenuItem = menuPanelRef.current?.querySelector("a, button");
    requestAnimationFrame(() => firstMenuItem?.focus());

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...(menuPanelRef.current?.querySelectorAll("a[href], button:not(:disabled)") || [])];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const handleOutsidePointer = (event) => {
      if (!menuPanelRef.current?.contains(event.target) && !menuButtonRef.current?.contains(event.target)) closeMenu(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, [mobileMenuOpen, closeMenu]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    if (mobileMenuOpen) closeMenu(false);
    if (id === "resume") {
      if (onOpenResume) onOpenResume();
      else setLocalResumeOpen(true);
      return;
    }
    if (location.pathname !== "/") {
      navigate({ pathname: "/", hash: `#${id}` });
      return;
    }

    const section = document.getElementById(id);
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerOffset = window.matchMedia("(max-width: 767px)").matches ? 88 : 96;
    const top = Math.max(0, window.scrollY + section.getBoundingClientRect().top - headerOffset);
    window.scrollTo({ top, behavior: reducedMotion ? "instant" : "smooth" });
  };

  const renderNavItem = (item, mobile = false) => {
    if (item.action === "resume") {
      const Icon = item.Icon;
      return (
        <button key={item.id} type="button" onClick={(event) => handleNavClick(event, item.id)} className={`nav-link nav-button${mobile ? " mobile-nav-link" : ""}`} aria-haspopup="dialog">
          {mobile && Icon && item.id !== "resume" && <Icon size={19} strokeWidth={1.8} aria-hidden="true" />}
          <span>{item.label}</span>
        </button>
      );
    }
    if (item.external) {
      const Icon = item.Icon;
      return (
        <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className={`nav-link${mobile ? " mobile-nav-link" : ""}`}>
          {mobile && Icon && <Icon size={19} strokeWidth={1.8} aria-hidden="true" />}
          <span>{item.label}</span>
        </a>
      );
    }
    return (
      <a
        key={item.id}
        href={item.route || `${location.pathname === "/" ? "" : "/"}#${item.id}`}
        onClick={(event) => handleNavClick(event, item.id)}
        className={`nav-link${mobile ? " mobile-nav-link" : ""}`}
      >
        <span>{item.label}</span>
      </a>
    );
  };

  const handleBrandClick = (event) => {
    event.preventDefault();
    if (location.pathname !== "/") navigate("/");
    else {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    }
    closeMenu(false);
  };

  return (
    <>
      <div
        className="header-scroll-progress fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})`, transition: "transform 50ms linear" }}
        aria-hidden="true"
      />
      <header
        ref={headerRef}
        className={`site-header sticky top-0 z-40 w-full${isScrolled ? " is-scrolled" : ""}${mobileMenuOpen ? " is-menu-open" : ""}`}
        onFocusCapture={() => setHeaderHasFocus(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHeaderHasFocus(false);
        }}
      >
        <div className="header-container max-w-6xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-4">
          <a href="/" onClick={handleBrandClick} className="header-brand" aria-label="Khaleed Mogaji home">
            <img src="/khaleed-mogaji-logo.webp" alt="" width="40" height="40" decoding="async" />
          </a>

          <nav className="header-desktop-nav items-center gap-7" aria-label="Main">
            {navItems.map((item) => renderNavItem(item))}
          </nav>

          <div className="header-actions flex items-center gap-3 md:ml-2">
            <ThemeToggle />
            <a
              href={location.pathname === "/" ? "#contact" : "/#contact"}
              onClick={(event) => handleNavClick(event, "contact")}
              className="header-contact"
            >
              <span className="header-contact-desktop-label">Get in Touch</span>
              <span className="header-contact-mobile-label">Get in Touch</span>
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(open => !open)}
              className="header-menu-toggle"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          ref={menuPanelRef}
          id="mobile-navigation"
          className="mobile-navigation-panel"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
        >
          <nav className="mobile-navigation-links" aria-label="Mobile navigation">
            {mobileNavItems.map((item) => renderNavItem(item, true))}
            <a
              href={location.pathname === "/" ? "#contact" : "/#contact"}
              onClick={(event) => handleNavClick(event, "contact")}
              className="nav-link mobile-nav-link mobile-contact-link"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      </header>
      {!onOpenResume && <ResumeSideDrawer isOpen={localResumeOpen} onClose={closeLocalResume} />}
    </>
  );
}
