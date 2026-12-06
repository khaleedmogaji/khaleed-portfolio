import React, { useLayoutEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutMePage from "./pages/AboutMePage";
import TruditCaseStudy from "./pages/TruditCaseStudy";
import LasuCaseStudy from "./pages/LasuCaseStudy";
import CampusNavigatorCaseStudy from "./pages/CampusNavigatorCaseStudy";
import AccountableCaseStudy from "./pages/AccountableCaseStudy";
import ProjectCaseStudyShell from "./components/work/ProjectCaseStudyShell";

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
      <CaseStudyEntryScrollReset />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutMePage />} />
        <Route element={<ProjectCaseStudyShell />}>
          <Route path="/work/trudit" element={<TruditCaseStudy />} />
          <Route path="/work/lasu-campus-navigator" element={<LasuCaseStudy />} />
          <Route path="/work/campus-navigator" element={<CampusNavigatorCaseStudy />} />
          <Route path="/work/accountable-hour" element={<AccountableCaseStudy />} />
        </Route>
        <Route path="/work/wedding-website" element={<Navigate to="/#work" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
