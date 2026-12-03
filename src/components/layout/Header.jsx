import React, { useCallback, useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, Download, Eye, Layers3, Mail, Menu, UserRound, X } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import { useLocation, useNavigate } from "react-router-dom";

const cvPath = "/Khaleed_Mogaji_Product_Designer_CV.pdf";
const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
];
const mobileNavItems = [
  { id: "work", label: "Work", Icon: Layers3 },
  { id: "about", label: "About", Icon: UserRound },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "contact", label: "Contact", Icon: Mail },
];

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
    if (location.pathname !== "/") {
      navigate({ pathname: "/", hash: `#${id}` });
      return;
    }

    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });

    if (id === "contact") {
      window.setTimeout(() => {
        const firstField = section.querySelector(
          "#contact-name, input#name, input[name='name'], form input:not([tabindex='-1']):not(.hidden), textarea, select",
        );
        if (firstField) firstField.focus({ preventScroll: true });
        else {
          const heading = section.querySelector("h2, h1");
          if (heading) {
            heading.setAttribute("tabindex", "-1");
            heading.focus({ preventScroll: true });
          }
        }
      }, 500);
    }
  };

  const renderNavItem = (item, mobile = false) => {
    const isActive = activeSection === item.id;
    return (
      <a
        key={item.id}
        href={`#${item.id}`}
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
            <a href={cvPath} target="_blank" rel="noreferrer" className="header-cv-link mobile-header-cv" aria-label="View my CV">
              <Eye size={16} aria-hidden="true" />
              <span>View CV</span>
            </a>
            <ThemeToggle />
            <a href={cvPath} target="_blank" rel="noreferrer" className="header-cv-link header-top-cv">
              <Eye size={16} aria-hidden="true" />
              <span>View my CV</span>
            </a>
            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, "contact")}
              className="header-contact"
              aria-label="Get in Touch"
            >
              <Mail className="contact-phone-icon" size={17} aria-hidden="true" />
              <span>Get in Touch</span>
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
            <a href="#contact" onClick={(event) => handleNavClick(event, "contact")} className="mobile-nav-link mobile-contact-link">
              Get in Touch
            </a>
          </nav>
          <div className="mobile-navigation-actions">
            <a href={cvPath} target="_blank" rel="noreferrer" className="header-cv-link mobile-download-link">
              <Download size={17} aria-hidden="true" />
              <span>View my CV</span>
            </a>
          </div>
        </div>
      </header>
      <div className="mobile-theme-toggle"><ThemeToggle /></div>
      <nav className={`mobile-bottom-nav${mobileNavHidden ? " is-hidden" : ""}`} aria-label="Mobile section navigation" aria-hidden={mobileNavHidden} inert={mobileNavHidden}>
        {mobileNavItems.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return <a
            key={id}
            href={`#${id}`}
            onClick={event => handleNavClick(event, id)}
            aria-current={isActive ? "location" : undefined}
            className={`mobile-bottom-nav-item${isActive ? " is-active" : ""}`}
          >
            <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </a>;
        })}
      </nav>
    </>
  );
}
