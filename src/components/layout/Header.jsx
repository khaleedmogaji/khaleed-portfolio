import React, { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Layers3, Menu, MessageCircle, UserRound, X } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import { useLocation, useNavigate } from "react-router-dom";
import ResumeSideDrawer from "../ui/ResumeSideDrawer";

const navItems = [
  { id: "work", label: "Work", Icon: Layers3 },
  { id: "about", label: "About", Icon: UserRound, route: "/about" },
  { id: "resume", label: "Résumé", Icon: FileText, action: "resume" },
];
const mobileNavItems = [...navItems];

export default function Header({ activeSection }) {
  const navigate = useNavigate();
  const location = useLocation();
  const headerRef = useRef(null);
  const menuPanelRef = useRef(null);
  const menuButtonRef = useRef(null);
  const lastScrollY = useRef(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileNavHidden, setMobileNavHidden] = useState(false);
  const [headerHasFocus, setHeaderHasFocus] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeResumePreview = useCallback(() => setResumeOpen(false), []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;
        setIsScrolled(currentY > 20);
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(totalHeight > 0 ? Math.min(Math.max(currentY / totalHeight, 0), 1) : 0);

        if (mobileMenuOpen || headerHasFocus || currentY < 100) setIsHidden(false);
        else if (delta > 5) setIsHidden(true);
        else if (delta < -5) setIsHidden(false);

        lastScrollY.current = currentY;
        ticking = false;
      });
      ticking = true;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headerHasFocus, mobileMenuOpen]);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMobileMenuOpen(false);
    if (restoreFocus) requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const closeOnResize = () => window.innerWidth >= 900 && setMobileMenuOpen(false);
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let previousY = window.scrollY;
    let frame = 0;
    const handleMobileScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - previousY;
        const navHasFocus = document.querySelector(".mobile-bottom-nav")?.contains(document.activeElement);
        if (!mobileQuery.matches || currentY < 80 || navHasFocus || delta < -5) setMobileNavHidden(false);
        else if (delta > 5) setMobileNavHidden(true);
        previousY = currentY;
        frame = 0;
      });
    };
    const handleBreakpointChange = () => {
      previousY = window.scrollY;
      setMobileNavHidden(false);
    };
    window.addEventListener("scroll", handleMobileScroll, { passive: true });
    mobileQuery.addEventListener("change", handleBreakpointChange);
    return () => {
      window.removeEventListener("scroll", handleMobileScroll);
      mobileQuery.removeEventListener("change", handleBreakpointChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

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
      if (!menuPanelRef.current?.contains(event.target)) closeMenu();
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
    if (mobileMenuOpen) closeMenu();
    if (id === "resume") {
      setResumeOpen(true);
      return;
    }
    if (id === "about") {
      navigate("/about");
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
    const isActive = item.id === "about" ? location.pathname === "/about" : activeSection === item.id;
    if (item.action === "resume") {
      const Icon = item.Icon;
      return (
        <button key={item.id} type="button" onClick={(event) => handleNavClick(event, item.id)} className={`nav-link nav-button${mobile ? " mobile-nav-link" : ""}`} aria-haspopup="dialog">
          {mobile && Icon && <Icon size={19} strokeWidth={1.8} aria-hidden="true" />}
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
        aria-current={isActive ? "location" : undefined}
        className={`nav-link${mobile ? " mobile-nav-link" : ""}${isActive ? " is-active" : ""}`}
      >
        <span>{item.label}</span>
      </a>
    );
  };

  const handleBrandClick = (event) => {
    event.preventDefault();
    if (location.pathname !== "/") navigate("/");
    else window.scrollTo({ top: 0, behavior: "smooth" });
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
        className={`site-header sticky top-0 z-40 w-full${isScrolled ? " is-scrolled" : ""}${isHidden && !mobileMenuOpen && !headerHasFocus ? " is-hidden" : ""}${mobileMenuOpen ? " is-menu-open" : ""}`}
        onFocusCapture={() => setHeaderHasFocus(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHeaderHasFocus(false);
        }}
      >
        <div className="header-container max-w-6xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-4">
          <a href="/" onClick={handleBrandClick} className="header-brand" aria-label="Khaleed Mogaji home">
            <img src="/khaleed-mogaji-logo.webp" alt="" width="40" height="40" decoding="async" />
            <span className="header-brand-name">Khaleed Mogaji</span>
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
              <MessageCircle className="contact-phone-icon" size={17} aria-hidden="true" />
              <span className="header-contact-desktop-label">Get in Touch</span>
              <span className="header-contact-mobile-label">Get in Touch</span>
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => mobileMenuOpen ? closeMenu() : setMobileMenuOpen(true)}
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
            {navItems.map((item) => renderNavItem(item, true))}
          </nav>
        </div>
      </header>
      <div className="mobile-theme-toggle"><ThemeToggle /></div>
      <nav className={`mobile-bottom-nav${mobileNavHidden ? " is-hidden" : ""}`} aria-label="Mobile section navigation" aria-hidden={mobileNavHidden} inert={mobileNavHidden}>
        {mobileNavItems.map(({ id, label, Icon, href, external }) => {
          const isActive = id === "about" ? location.pathname === "/about" : activeSection === id;
          const destination = href || (id === "about" ? "/about" : id === "resume" ? "#resume-preview" : `#${id}`);
          const handleClick = item => event => {
            if (item.action === "resume") handleNavClick(event, item.id);
            else if (!item.external) handleNavClick(event, item.id);
          };
          return <a
            key={id}
            href={destination}
            onClick={external ? undefined : handleClick({ id, action: navItems.find(item => item.id === id)?.action })}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-current={isActive ? "location" : undefined}
            className={`mobile-bottom-nav-item${isActive ? " is-active" : ""}`}
          >
            {Icon && <Icon size={19} strokeWidth={1.8} aria-hidden="true" />}
            <span>{label}</span>
          </a>;
        })}
      </nav>
      <ResumeSideDrawer isOpen={resumeOpen} onClose={closeResumePreview} />
    </>
  );
}
