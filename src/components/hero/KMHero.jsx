import React, { useState, useEffect } from "react";
import { Copy, Check, Clock } from "lucide-react";
import CentralIntroduction from "./CentralIntroduction";
import ThemeToggle from "../ui/ThemeToggle";
import { useScrollToSection } from "../../hooks/useScrollToSection";
import { resumeMeta } from "../../data/experience";

export default function KMHero({ activeSection }) {
  const scrollTo = useScrollToSection();
  const [copied, setCopied] = useState(false);
  const [lagosTime, setLagosTime] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection for sticky header subtle blur & shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Live clock for Lagos, Nigeria (WAT / UTC+1)
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setLagosTime(timeStr);
      } catch {
        setLagosTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(resumeMeta.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const navItems = [
    { id: "about", label: "About" },
    { id: "approach", label: "Approach" },
    { id: "work", label: "Work" },
    { id: "tools", label: "Tools" },
    { id: "experience", label: "Experience" },
  ];

  return (
    <>
      {/* 1-Click Copy Toast Notification */}
      {copied && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-ink text-background px-4 py-2 rounded-full shadow-2xl flex items-center gap-2 text-xs font-mono border border-background/20 animate-fadeIn">
          <Check className="w-3.5 h-3.5 text-text" />
          <span>khaleedmogaji@gmail.com copied to clipboard!</span>
        </div>
      )}

      {/* STICKY HEADER with subtle blur and shadow when scrolled */}
      <div
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.06)] border-b border-subtle py-3"
            : "border-b border-subtle py-4"
        }`}
        style={{
          backgroundColor: isScrolled ? "var(--color-header-bg)" : "transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Brand Heading + Live Local Time Indicator */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-serif-display text-xl sm:text-2xl font-normal text-ink uppercase tracking-tight text-left cursor-pointer hover:opacity-75 transition-opacity focus:outline-none focus-visible:ring-1 focus-visible:ring-ink"
            >
              Khaleed Mogaji
            </button>

            {/* Live Lagos Clock & Status Pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full border border-subtle bg-paper text-[11px] font-mono text-muted shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-statusNeutral opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-statusNeutral"></span>
              </span>
              <span className="text-ink font-medium">Lagos, NG</span>
              <span>•</span>
              <span className="text-ink/80 flex items-center gap-1">
                <Clock className="w-3 h-3 text-muted" />
                {lagosTime || "WAT"}
              </span>
            </div>
          </div>

          {/* Navigation Items with Left-to-Right Underline Draw + Theme Toggle + Copy Email */}
          <nav aria-label="Main Navigation" className="flex items-center gap-3 sm:gap-5">
            <ul className="hidden lg:flex items-center gap-6 list-none m-0 p-0 text-[11px] uppercase tracking-widest2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`nav-link-draw transition-colors cursor-pointer py-1 ${
                        isActive
                          ? "text-ink font-semibold is-active"
                          : "text-muted hover:text-ink"
                      }`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Dark Mode Toggle Button */}
            <ThemeToggle />

            {/* 1-Click Copy Email Button */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-primary flex items-center gap-1.5 px-3 py-1.5 border border-subtle hover:border-ink text-[11px] font-mono text-ink rounded-md bg-paper transition-all cursor-pointer shadow-2xs"
              title="Copy email to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-text" /> : <Copy className="w-3.5 h-3.5 text-muted" />}
              <span className="hidden sm:inline">{copied ? "Copied" : "Copy Email"}</span>
            </button>

            {/* Get In Touch Primary Button */}
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="btn-primary text-[11px] md:text-xs uppercase tracking-widest2 text-background bg-ink hover:bg-ink/85 transition-colors font-medium cursor-pointer px-3.5 py-1.5 rounded-md shadow-xs"
            >
              Get In Touch
            </button>
          </nav>

        </div>
      </div>

      {/* Main Hero Section Body */}
      <header className="relative min-h-[85vh] flex flex-col justify-between pt-6 md:pt-10 pb-8 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto w-full z-10">
        
        {/* Hero Centerpiece: Animated Introduction with orchestrated load sequence */}
        <div className="my-auto py-10 sm:py-16 w-full flex justify-center">
          <CentralIntroduction />
        </div>

        {/* Bottom Identity & Purpose Bar */}
        <div className="pt-6 border-t border-subtle flex flex-col md:flex-row md:items-end justify-between gap-4 text-xs font-dm-sans">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 uppercase tracking-widest2 text-muted text-[11px]">
            <span className="text-ink font-semibold">Product Designer (UI/UX)</span>
            <span className="hidden sm:inline text-subtle">•</span>
            <span>Computer Science Graduate</span>
            <span className="hidden sm:inline text-subtle">•</span>
            <span>B.Sc. LASU</span>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-ink/70 leading-relaxed font-normal">
            Bridging product thinking, user understanding, and technical systems to create purposeful digital experiences.
          </p>
        </div>

      </header>
    </>
  );
}
