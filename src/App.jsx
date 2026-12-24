import React, { useEffect, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import HomePage from "./pages/KhTvHome";
import TruditCaseStudy from "./pages/TruditCaseStudy";
import CampusNavigatorCaseStudy from "./pages/CampusNavigatorCaseStudy";
import AccountableCaseStudy from "./pages/AccountableCaseStudy";
import ProjectCaseStudyShell from "./components/work/ProjectCaseStudyShell";
import CookieConsent from "./components/CookieConsent";

function RouteAnalytics() {
  const location = useLocation();
  const lastTrackedKey = useRef("");

  useEffect(() => {
    if (!window.gtag || lastTrackedKey.current === location.key) return;
    const consent = (() => { try { return JSON.parse(localStorage.getItem("portfolio-cookie-consent") || "null"); } catch { return null; } })();
    if (!consent?.analytics) return;
    lastTrackedKey.current = location.key;
    const pagePath = `${location.pathname}${location.search}${location.hash}`;
    const section = location.pathname === "/" ? location.hash.slice(1) : "";
    window.gtag("event", "page_view", {
      page_location: window.location.href,
      page_path: pagePath,
      page_title: section ? `${section} | Khaleed Mogaji — Product Designer` : document.title,
    });
  }, [location.hash, location.key, location.pathname, location.search]);

  useEffect(() => {
    const onConsent = (event) => {
      if (!event.detail?.analytics || !window.gtag) return;
      const pagePath = `${location.pathname}${location.search}${location.hash}`;
      const section = location.pathname === "/" ? location.hash.slice(1) : "";
      window.gtag("event", "page_view", { page_location: window.location.href, page_path: pagePath, page_title: section ? `${section} | Khaleed Mogaji — Product Designer` : document.title });
      lastTrackedKey.current = location.key;
    };
    window.addEventListener("portfolio-consent-change", onConsent);
    return () => window.removeEventListener("portfolio-consent-change", onConsent);
  }, [location.hash, location.key, location.pathname, location.search]);

  return null;
}

function CaseStudyEntryScrollReset() {
  const { pathname } = useLocation();
  const previousPath = useRef(null);

  useLayoutEffect(() => {
    const wasCaseStudy = previousPath.current?.startsWith("/work/") ?? false;
    const isCaseStudy = pathname.startsWith("/work/");

    if (isCaseStudy && !wasCaseStudy) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    previousPath.current = pathname;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteAnalytics />
      <CaseStudyEntryScrollReset />
      <CookieConsent />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<Navigate to="/#about" replace />} />
        <Route element={<ProjectCaseStudyShell />}>
          <Route path="/work/trudit" element={<TruditCaseStudy />} />
          <Route path="/work/lasu-campus-navigator" element={<CampusNavigatorCaseStudy />} />
          <Route path="/work/campus-navigator" element={<CampusNavigatorCaseStudy />} />
          <Route path="/work/accountable-hour" element={<AccountableCaseStudy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
