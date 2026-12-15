import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, Outlet, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Header from "../layout/Header";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./ProjectCaseStudyShell.css";

const projects = [
  { id:"campus", path:"/work/campus-navigator", title:"LASU Campus Navigator", image:"/lasu-campus-navigator-home.png" },
  { id:"trudit", path:"/work/trudit", title:"Trudit", image:"/trudit-case-study/account-type.png" },
  { id:"accountable-hour", path:"/work/accountable-hour", title:"Accountable Hour Series", image:"/accountable-hour/selected-work-thumb.webp" }
];

const routeDetails = {
  "/work/trudit": { title:"Trudit Case Study — Khaleed Mogaji", description:"A product design case study for Trudit, a recruitment and professional networking platform." },
  "/work/campus-navigator": { title:"LASU Campus Navigator — Khaleed Mogaji", description:"An independently designed and developed responsive campus navigation web application for Lagos State University's Ojo campus." },
  "/work/lasu-campus-navigator": { title:"LASU Campus Navigator — Khaleed Mogaji", description:"An independently designed and developed responsive campus navigation web application for Lagos State University's Ojo campus." },
  "/work/accountable-hour": { title:"Accountable Hour Series Website — Khaleed Mogaji", description:"A collaborative product design case study covering UX research, user flows, and the Events and Contact page designs." }
};

function currentProjectIndex(path) {
  const alias = path === "/work/lasu-campus-navigator" ? "/work/campus-navigator" : path;
  return projects.findIndex(project => project.path === alias);
}

function NavigationCard({ project, direction }) {
  const navigate = useNavigate();
  const isHome = project.id === "home";
  const to = isHome ? "/#work" : project.path;
  const handleClick = event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to, { state: { projectDirection: direction, projectScrollY: 0 } });
  };
  const content = <>
    {direction < 0 && <ArrowLeft className="project-nav-arrow" size={17} aria-hidden="true"/>}
    {project.image && <img className="project-nav-thumb" src={project.image} alt="" loading="lazy"/>}
    <span className="project-nav-card-copy"><small>{direction < 0 ? "PREVIOUS PROJECT" : isHome ? "RETURN TO" : "NEXT PROJECT"}</small><b>{project.title}</b></span>
    {direction > 0 && <ArrowRight className="project-nav-arrow" size={17} aria-hidden="true"/>}
  </>;
  return <Link className={`project-nav-card ${direction < 0 ? "project-nav-previous" : "project-nav-next"}`} to={to} onClick={handleClick}>{content}</Link>;
}

function ProjectNavigation({ pathname }) {
  const index = currentProjectIndex(pathname);
  let previous, next;
  if (index >= 0) {
    previous = index > 0 ? { ...projects[index - 1] } : { id:"home", title:"Selected Work" };
    next = index < projects.length - 1 ? { ...projects[index + 1] } : { id:"home", title:"Other Projects" };
  } else if (pathname === "/work/accountable-hour") {
    previous = { id:"home", title:"Other Projects" };
    next = projects[0];
  } else {
    previous = projects[0];
    next = projects[2];
  }
  const hidePrevious = pathname === "/work/trudit";
  return <nav className={`project-route-navigation${hidePrevious ? " project-route-navigation-single" : ""}`} aria-label="Navigate between projects">
    {!hidePrevious && <NavigationCard project={previous} direction={-1}/>}
    <NavigationCard project={next} direction={1}/>
  </nav>;
}

export default function ProjectCaseStudyShell() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const reduceMotion = useReducedMotion();
  const previousPath = useRef(location.pathname);
  const previousLocation = useRef(location);
  const scrollPositions = useRef(new Map());
  const didMount = useRef(false);
  const lastBackScrollY = useRef(0);
  const [backLinkHidden, setBackLinkHidden] = useState(false);
  const [revealRefresh, setRevealRefresh] = useState(0);
  const transitionRef = useRef(null);
  const index = currentProjectIndex(location.pathname);
  const previousIndex = currentProjectIndex(previousPath.current);
  const routeDirection = index >= 0 && previousIndex >= 0 ? (index >= previousIndex ? 1 : -1) : navigationType === "POP" ? -1 : 1;
  const direction = navigationType === "POP" ? routeDirection : (location.state?.projectDirection ?? routeDirection);

  useScrollReveal(transitionRef, "[data-scroll-reveal]", revealRefresh);

  const savedScrollY = navigationType === "POP"
    ? (scrollPositions.current.get(location.key) ?? location.state?.projectScrollY)
    : location.state?.projectScrollY;

  useEffect(() => {
    lastBackScrollY.current = window.scrollY;
    setBackLinkHidden(false);
    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastBackScrollY.current;

        if (currentY < 100) setBackLinkHidden(false);
        else if (delta > 5) setBackLinkHidden(true);
        else if (delta < -5) setBackLinkHidden(false);

        lastBackScrollY.current = currentY;
        frame = 0;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  useLayoutEffect(() => {
    const previous = previousLocation.current;
    if (previous.pathname !== location.pathname) {
      scrollPositions.current.set(previous.key, window.scrollY);
      if (navigationType === "PUSH" && location.state?.projectDirection) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
    previousLocation.current = location;
    previousPath.current = location.pathname;
  }, [location, navigationType]);

  useEffect(() => {
    const details = routeDetails[location.pathname] || routeDetails["/work/trudit"];
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = details.title;
    if (description) description.content = details.description;
    const wasMounted = didMount.current;
    didMount.current = true;
    let focusTimer;
    if (wasMounted) {
      focusTimer = window.setTimeout(() => {
        const heading = document.querySelector(".case-study-transition h1");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
      }, reduceMotion ? 0 : 540);
    }
    return () => {
      window.clearTimeout(focusTimer);
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
    };
  }, [location.pathname, reduceMotion]);

  return <div className={`project-case-shell${backLinkHidden ? " back-link-hidden" : ""}`}>
    <Header activeSection={null}/>
    <div className="case-study-transition-frame">
      <AnimatePresence initial={false} mode="wait" custom={direction}>
        <motion.div
          ref={transitionRef}
          key={location.pathname}
          className="case-study-transition"
          custom={direction}
          initial="enter"
          animate="center"
          exit="leave"
          variants={{
            enter: d => ({ opacity:0, x:reduceMotion?0:d*44 }),
            center: { opacity:1, x:0 },
            leave: d => ({ opacity:0, x:reduceMotion?0:d*-44 })
          }}
          transition={{ duration:reduceMotion?0:.25, ease:[.22,.72,.22,1] }}
          onAnimationComplete={phase => {
            if (phase === "center") {
              setRevealRefresh(version => version + 1);
              if (Number.isFinite(savedScrollY)) {
                window.scrollTo({ top: savedScrollY, behavior: "instant" });
              }
            }
          }}
        >
          <div className={`case-study-topbar${backLinkHidden ? " is-hidden" : ""}`}>
            <Link className="case-study-back-link" to="/#work" aria-label="Back to selected work">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back</span>
            </Link>
          </div>
          <Outlet/>
          <ProjectNavigation pathname={location.pathname}/>
        </motion.div>
      </AnimatePresence>
    </div>
  </div>;
}
