import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TruditCaseStudy from "./pages/TruditCaseStudy";
import LasuCaseStudy from "./pages/LasuCaseStudy";
import CampusNavigatorCaseStudy from "./pages/CampusNavigatorCaseStudy";
import AccountableCaseStudy from "./pages/AccountableCaseStudy";
import ProjectCaseStudyShell from "./components/work/ProjectCaseStudyShell";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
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
