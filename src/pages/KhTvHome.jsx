import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Copy, Download, FileText, House, MapPin, Pause, Phone, Play, Power, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { NewsPresenter } from "../components/khtv/BroadcastArt";
import { FigmaIcon, NotionIcon, ChatGPTIcon, ClaudeIcon, CodexIcon, GeminiIcon } from "../components/ui/ToolIcons";
import { useBroadcastNarration } from "../components/khtv/useBroadcastNarration";
import { resumeMeta } from "../data/experience";
import { broadcastScripts, channelClips } from "../components/khtv/broadcastScripts";
import "./KhTvHome.css";

const channels = [
  { id: "welcome", label: "Welcome", number: "00" },
  { id: "about", label: "About", number: "01" },
  { id: "work", label: "Work", number: "02" },
  { id: "experience", label: "Experience", number: "03" },
  { id: "cv", label: "Résumé", number: "04" },
  { id: "contact", label: "Contact", number: "05" },
];

const features = [
  { title: "LASU Campus Navigator", clip: "04-work-campus-navigator", image: "/lasu-campus-navigator-home.png", path: "/work/campus-navigator" },
  { title: "Trudit", clip: "05-work-trudit", image: "/work-previews/trudit.webp", path: "/work/trudit" },
  { title: "Accountable Hour Series", clip: "06-work-accountable-hour", image: "/work-previews/accountable-hour.webp", path: "/work/accountable-hour" },
];

const philosophyStickers = [
  { src: "/human-centred-design-sticker.png", label: "Human-centred design" },
  { src: "/business-goals-sticker.png", label: "Business goals" },
  { src: "/technology-sticker.png", label: "Technology" },
];

const resumeUrl = "/Khaleed_Mogaji_Product_Designer_CV.pdf";

const aboutTools = [
  ["Figma", FigmaIcon], ["FigJam", FigmaIcon], ["Notion", NotionIcon],
  ["ChatGPT", ChatGPTIcon], ["Claude", ClaudeIcon], ["Codex", CodexIcon], ["Gemini", GeminiIcon],
];

function LinkedInActionIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10v7M8 7.25v.01M12 17v-4a3 3 0 0 1 6 0v4M12 10v7" />
  </svg>;
}

function GitHubActionIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77a5.07 5.07 0 0 0-.09-3.77S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" />
  </svg>;
}

function shouldShowIntro() {
  if (channels.some(item => item.id === window.location.hash.slice(1))) return false;
  try { return sessionStorage.getItem("kh-tv-entered") !== "yes"; } catch { return true; }
}

function channelFromHash() {
  const id = window.location.hash.slice(1);
  return channels.some(item => item.id === id) ? id : "welcome";
}

function initialRemoteState() {
  if (channelFromHash() !== "welcome") return "ready";
  try { return sessionStorage.getItem("kh-tv-remote-picked") === "yes" ? "ready" : "resting"; }
  catch { return "resting"; }
}

function initialTvPower(locationState) {
  if (locationState?.turnTvOn === true || locationState?.returnToSelectedWork === true) return true;
  try {
    const savedPower = sessionStorage.getItem("kh-tv-power");
    if (savedPower !== null) return savedPower === "on";
  } catch { /* Session storage is optional. */ }
  return window.location.hash === "#work";
}

function RemoteTable({ onPickUp, picking, pickupRef }) {
  return (
    <div className={`kh-remote-table${picking ? " is-picking" : ""}`}>
      <div className="kh-table-surface" aria-hidden="true" />
      <div className="kh-table-legs" aria-hidden="true" />
      {!picking && <button ref={pickupRef} type="button" className="kh-mini-remote" onClick={onPickUp} aria-label="Pick up the remote">
        <span className="kh-mini-brand" aria-hidden="true">KH</span>
        <span className="kh-mini-keys" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        <span className="kh-mini-pad" aria-hidden="true" />
      </button>}
      {!picking && <span className="kh-pickup-label" aria-hidden="true">
        <span>Pick up remote</span>
        <svg className="kh-pickup-hand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 11V5a1.5 1.5 0 0 1 3 0v5-2a1.5 1.5 0 0 1 3 0v2-1a1.5 1.5 0 0 1 3 0v2-1a1.5 1.5 0 0 1 3 0v5c0 4-2.7 6-6.5 6h-1c-2.4 0-3.8-1.1-5-2.7L4.8 14a1.5 1.5 0 0 1 2.3-1.9L9 14" />
        </svg>
      </span>}
    </div>
  );
}

function ChannelHeading({ children }) {
  return <div className="kh-program-heading"><h2>{children}</h2><NewsPresenter /></div>;
}

function BroadcastContent({ channel, clip, project }) {
  const script = broadcastScripts[clip];
  if (!script) return null;
  if (channel === "welcome") return (
    <div className="kh-welcome">
      <div className="kh-welcome-copy">
        <h1>{script.heading}</h1>
        <h2>{script.paragraphs[0]}</h2>
        <p>{script.paragraphs[1]}</p>
      </div>
      <NewsPresenter />
    </div>
  );

  if (channel === "work") return (
    <div className="kh-program">
      <ChannelHeading>{broadcastScripts["03-work-intro"].heading}</ChannelHeading>
      <div className="kh-script-copy">
        {broadcastScripts["03-work-intro"].paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="kh-features">
        {features.map(item => {
          const projectScript = broadcastScripts[item.clip];
          return (
            <Link className={`kh-feature kh-feature-link${project?.clip === item.clip ? " is-selected" : ""}`} key={item.clip} to={item.path} aria-label={`Open ${projectScript.heading} case study`}>
              <img src={item.image} alt="" decoding="async" />
              <div>
                <h3>{projectScript.heading}</h3>
                {projectScript.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );

  if (channel === "experience") return (
    <div className="kh-program kh-experience-program">
      <ChannelHeading>{script.heading}</ChannelHeading>
      <div className="kh-experience-list">
        {script.entries.map((entry, index) => (
          <article className="kh-experience-item" key={entry.company}>
            <h3>
              <strong>{entry.company}</strong> — <strong>{entry.role}</strong>
              <span> | {entry.dates}</span>
            </h3>
            <p>{script.paragraphs[index]}</p>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <div className="kh-program">
      <ChannelHeading>{script.heading}</ChannelHeading>
      <div className="kh-script-copy">
        {script.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {channel === "about" && <section className="kh-about-tools" aria-labelledby="kh-about-tools-title">
        <h3 id="kh-about-tools-title">Tools i work with</h3>
        <ul className="kh-about-tool-logos">
          {aboutTools.map(([name, Icon]) => <li key={name} role="img" aria-label={name} tabIndex={0} data-tooltip={name}><Icon className="kh-about-tool-mark" /></li>)}
        </ul>
      </section>}
      {project && <>
        <Link className="kh-project-preview-link" to={project.path} aria-label={`Open ${project.title} case study`}>
          <img className="kh-project-preview" src={project.image} alt={`${project.title} project preview`} />
        </Link>
        <Link className="kh-screen-link" to={project.path}>Read case study <ArrowRight size={16} /></Link>
      </>}
      {channel === "cv" && <div className="kh-cv-preview">
        <img src="/khaleed-resume-preview.webp" alt="Résumé preview" width="1061" height="1500" decoding="async" />
      </div>}
      {channel === "contact" && <a className="kh-contact-email" href={`mailto:${resumeMeta.email}`}>{resumeMeta.email}</a>}
    </div>
  );
}

function RemoteControl({ channel, selectChannel, power, tvOn, togglePower, narration, volume, setVolume, muted, setMuted, copyEmail, actionStatus, reportAction, returnRemote, project, selectProject }) {
  const speechPlaying = narration.status === "playing" || narration.status === "loading";
  const isDisabled = !power;
  const blockWhenOff = event => { if (isDisabled) event.preventDefault(); };
  return (
    <aside className="kh-remote" aria-label="Television remote control">
      <div className="kh-remote-channels">{channels.slice(1).map(item => <div className="kh-remote-channel-group" data-channel={item.id} key={item.id}>
        <button disabled={!power} className={channel === item.id && power ? "is-active" : ""} aria-pressed={channel === item.id && power} onClick={() => selectChannel(item.id)}>{item.label}</button>
        {item.id === "work" && <div className="kh-remote-actions" aria-label="Project case studies">
          {features.map((feature, index) => <Link key={feature.clip} aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} to={feature.path} onClick={blockWhenOff}>{["LASU case study", "Trudit case study", "Acc. case study"][index]}</Link>)}
        </div>}
        {item.id === "cv" && <div className="kh-remote-actions" aria-label="Resume actions">
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeUrl} target="_blank" rel="noreferrer" onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("CV OPENED"); }}>View Résumé</a>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeUrl} download onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("CV DOWNLOAD STARTED"); }}>Download</a>
        </div>}
        {item.id === "contact" && <div className="kh-remote-actions" aria-label="Contact actions">
          <button type="button" disabled={isDisabled} onClick={copyEmail}>Copy email</button>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeMeta.linkedin} target="_blank" rel="noreferrer" onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("LINKEDIN OPENED"); }}>LinkedIn</a>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeMeta.github} target="_blank" rel="noreferrer" onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("GITHUB OPENED"); }}>GitHub</a>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={`tel:${resumeMeta.phone}`} onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("PHONE LINK SELECTED"); }}>Phone</a>
        </div>}
      </div>)}
      <span className="kh-action-status" role="status">{actionStatus === "Email copied" ? "" : actionStatus}</span>
      </div>
      <div className="kh-remote-footer-controls" aria-label="TV controls">
        <button type="button" className="kh-remote-icon-button" data-tooltip="Mute narration" disabled={isDisabled} onClick={() => setMuted(!muted)} aria-pressed={muted} aria-label="Mute narration">{muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}</button>
        <button type="button" className="kh-remote-power kh-remote-icon-button" data-tooltip={tvOn ? "Turn TV off" : "Turn TV on"} onClick={togglePower} aria-label={tvOn ? "Turn television off" : "Turn television on"} aria-pressed={tvOn}><Power size={14} aria-hidden="true" /></button>
        <button type="button" className="kh-remote-icon-button" data-tooltip="Home" disabled={!power} aria-label="Return to welcome" onClick={() => selectChannel("welcome")}><House size={16} aria-hidden="true" /></button>
      </div>
      {narration.supported && <div className="kh-remote-broadcast-controls" role="group" aria-label="Voice-over controls">
        <button type="button" className="kh-remote-play kh-remote-icon-button" data-tooltip={speechPlaying ? "Pause narration" : narration.status === "paused" ? "Resume narration" : "Play narration"} aria-label={speechPlaying ? "Pause narration" : narration.status === "paused" ? "Resume narration" : "Play narration"} disabled={!narration.enabled} onClick={speechPlaying ? narration.pause : narration.play}>
          {speechPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
        <label className="kh-remote-volume" htmlFor="kh-tv-volume" data-tooltip="Volume">
          <input id="kh-tv-volume" className="kh-volume-knob" aria-label="Narration volume" type="range" min="0" max="1" step=".05" value={volume} disabled={isDisabled} style={{ "--volume-angle": `${-135 + volume * 270}deg`, "--volume-fill": `${volume * 100}%` }} onChange={event => setVolume(Number(event.target.value))} />
        </label>
        <button type="button" className="kh-remote-replay kh-remote-icon-button" data-tooltip="Replay narration" aria-label="Replay narration" disabled={!narration.enabled || narration.status === "idle"} onClick={narration.replay}><RotateCcw size={16} aria-hidden="true" /></button>
      </div>}
    </aside>
  );
}

export default function KhTvHome() {
  const location = useLocation();
  const [intro, setIntro] = useState(shouldShowIntro);
  const [channel, setChannel] = useState(channelFromHash);
  const [tunedChannel, setTunedChannel] = useState(channelFromHash);
  const [tuningPhase, setTuningPhase] = useState("idle");
  const [power, setPower] = useState(() => initialTvPower(location.state));
  const [actionStatus, setActionStatus] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewedSticker, setViewedSticker] = useState(null);
  const [screenVisible, setScreenVisible] = useState(false);
  const [remoteState, setRemoteState] = useState(initialRemoteState);
  const pickupRef = useRef(null);
  const stickerCloseRef = useRef(null);
  const stickerTriggerRef = useRef(null);
  const remotePanelRef = useRef(null);
  const pickupRect = useRef(null);
  const copyTimer = useRef(null);
  const screenRef = useRef(null);
  const narrationContentRef = useRef(null);
  const previousChannel = useRef(channel);
  const current = channels.find(item => item.id === tunedChannel);
  const project = tunedChannel === "work" ? selectedProject : null;
  const clip = project?.clip || channelClips[tunedChannel];
  const narrationEnabled = !intro && power && screenVisible && tuningPhase === "idle";
  const narration = useBroadcastNarration(clip, narrationEnabled, narrationContentRef, true);

  useEffect(() => {
    if (!location.state?.returnToSelectedWork) return;
    try { sessionStorage.setItem("kh-tv-entered", "yes"); } catch { /* Session storage is optional. */ }
    try { sessionStorage.setItem("kh-tv-power", "on"); } catch { /* Session storage is optional. */ }
    setIntro(false);
    setPower(true);
    setChannel("work");
    setTunedChannel("work");
    setSelectedProject(null);
    setTuningPhase("idle");
  }, [location.key, location.state]);

  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    let idleId;
    let timer;
    const preload = () => {
      for (const src of [...features.map(item => item.image), "/khaleed-resume-preview.webp"]) {
        const image = new Image();
        image.decoding = "async";
        image.fetchPriority = "low";
        image.src = src;
      }
      fetch(resumeUrl, { priority: "low" }).catch(() => {});
    };
    const schedule = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(preload, { timeout: 3000 });
      else timer = window.setTimeout(preload, 1200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      window.clearTimeout(timer);
    };
  }, []);

  function closeSticker() {
    setViewedSticker(null);
  }

  useEffect(() => {
    if (!viewedSticker) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = event => {
      if (event.key === "Escape") setViewedSticker(null);
      if (event.key === "Tab") {
        event.preventDefault();
        stickerCloseRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    window.requestAnimationFrame(() => stickerCloseRef.current?.focus({ preventScroll: true }));
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.requestAnimationFrame(() => stickerTriggerRef.current?.focus({ preventScroll: true }));
    };
  }, [viewedSticker]);

  function pickUpRemote() {
    if (remoteState !== "resting") return;
    pickupRect.current = pickupRef.current?.getBoundingClientRect();
    setRemoteState("picking");
  }

  function returnRemote() {
    try { sessionStorage.removeItem("kh-tv-remote-picked"); } catch { /* Storage is optional. */ }
    setRemoteState("resting");
    window.requestAnimationFrame(() => pickupRef.current?.focus({ preventScroll: true }));
  }

  useLayoutEffect(() => {
    if (remoteState !== "picking") return undefined;
    const panel = remotePanelRef.current;
    const start = pickupRect.current;
    const finish = () => {
      try { sessionStorage.setItem("kh-tv-remote-picked", "yes"); } catch { /* Storage is optional. */ }
      setRemoteState("ready");
    };
    if (!panel || !start || !panel.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return undefined;
    }
    const end = panel.getBoundingClientRect();
    const dx = start.left - end.left;
    const dy = start.top - end.top;
    const sx = start.width / end.width;
    const sy = start.height / end.height;
    const animation = panel.animate([
      { transform: `translate(${dx}px, ${dy}px) perspective(850px) rotateX(52deg) rotateZ(-15deg) scale(${sx}, ${sy})`, offset: 0 },
      { transform: `translate(${dx * .45}px, ${dy * .45 - 24}px) perspective(850px) rotateX(20deg) rotateZ(-7deg) scale(.72)`, offset: .55 },
      { transform: "translate(0, 0) perspective(850px) rotateX(0deg) rotateZ(0deg) scale(1)", offset: 1 },
    ], { duration: 850, easing: "cubic-bezier(.22,.7,.2,1)", fill: "both" });
    animation.onfinish = finish;
    return () => animation.cancel();
  }, [remoteState]);

  useLayoutEffect(() => {
    const changed = previousChannel.current !== channel;
    previousChannel.current = channel;
    if (!changed) return undefined;
    setTunedChannel(channel);
    if (power && !intro) setTuningPhase(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "idle" : "on");
    return undefined;
  }, [channel, power, intro]);

  useEffect(() => {
    let timer;
    if (tuningPhase === "static") timer = window.setTimeout(() => setTuningPhase("on"), 8000);
    else if (tuningPhase === "playing") timer = window.setTimeout(() => setTuningPhase("on"), 1500);
    else if (tuningPhase === "on") timer = window.setTimeout(() => setTuningPhase("idle"), 320);
    return () => window.clearTimeout(timer);
  }, [tuningPhase]);

  function togglePower() {
    const next = !power;
    setPower(next);
    try { sessionStorage.setItem("kh-tv-power", next ? "on" : "off"); } catch { /* Storage is optional. */ }
    if (!next) {
      setTuningPhase("idle");
      return;
    }
    narration.unlock();
    // An explicit power-on should always show the tuning video once.
    setTuningPhase("static");
  }

  function startStaticPlayback() {
    try { sessionStorage.setItem("kh-tv-startup-played", "yes"); } catch { /* Storage is optional. */ }
    setTuningPhase(phase => phase === "static" ? "playing" : phase);
  }

  useEffect(() => {
    const screen = screenRef.current;
    if (intro || !power || !screen) {
      setScreenVisible(false);
      return undefined;
    }
    if (!("IntersectionObserver" in window)) {
      setScreenVisible(!document.hidden);
      return undefined;
    }
    let inView = false;
    const updateVisibility = () => setScreenVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      updateVisibility();
    }, { threshold: [0, 0.15] });
    observer.observe(screen);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [intro, power]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  function reportAction(message) {
    setActionStatus(message);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setActionStatus(""), message === "Email copied" ? 3000 : 4000);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(resumeMeta.email);
      reportAction("Email copied");
    } catch {
      reportAction("COPY FAILED — SELECT EMAIL ON SCREEN");
    }
  }

  useEffect(() => {
    function handleHashChange() {
      setSelectedProject(null);
      setChannel(channelFromHash());
      if (window.location.hash) setIntro(false);
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  function enter() {
    try { sessionStorage.setItem("kh-tv-entered", "yes"); } catch { /* Session storage may be unavailable. */ }
    try { sessionStorage.setItem("kh-tv-power", "on"); } catch { /* Session storage may be unavailable. */ }
    narration.unlock();
    setIntro(false);
    setPower(true);
    setTuningPhase("static");
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }

  function enterWork() {
    try { sessionStorage.setItem("kh-tv-entered", "yes"); } catch { /* Session storage may be unavailable. */ }
    try { sessionStorage.setItem("kh-tv-power", "on"); } catch { /* Session storage may be unavailable. */ }
    narration.unlock();
    setIntro(false);
    setPower(true);
    setChannel("work");
    setTunedChannel("work");
    setSelectedProject(null);
    setTuningPhase("idle");
    setScreenVisible(true);
    if (window.location.hash !== "#work") window.location.hash = "work";
  }
  function selectChannel(id) {
    if (!power || tuningPhase !== "idle") return;
    narration.unlock();
    setActionStatus("");
    setSelectedProject(null);
    setChannel(id);
    if (window.location.hash !== `#${id}`) window.location.hash = id;
    if (window.matchMedia("(max-width: 760px)").matches) {
      screenRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  function selectProject(item) {
    if (!power || tuningPhase !== "idle") return;
    narration.unlock();
    setActionStatus("");
    setSelectedProject(item);
    setTuningPhase("on");
    if (window.matchMedia("(max-width: 760px)").matches) {
      screenRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  if (intro) return (
    <main className="kh-intro">
      <div className="kh-intro-container">
        <div className="kh-intro-top"><img className="kh-brand-mark" src="/khaleed-mogaji-emblem.png" alt="Khaleed Mogaji logo" /></div>
        <div className="kh-intro-body"><div>
          <h1>Welcome to my portfolio</h1><h2>I'm Khaleed, a Product Designer</h2>
          <p>I design digital products that balance user needs, business goals and technology to solve real problems.</p>
          <p className="kh-intro-availability"><MapPin aria-hidden="true" /> <span>Lagos, Nigeria</span></p>
          <div className="kh-intro-actions">
            <button className="kh-tune" onClick={enter}>TUNE IN <ArrowRight size={19} /></button>
            <button className="kh-view-work" onClick={enterWork}>View Work</button>
          </div>
        </div><div className="kh-intro-stickers" aria-label="Design principles: human-centred design, business goals, and technology">
          <img className="kh-intro-sticker kh-intro-sticker-human" src="/human-centred-design-sticker.png" alt="Human-centred design sticker" />
          <img className="kh-intro-sticker kh-intro-sticker-business" src="/business-goals-sticker.png" alt="Business goals sticker" />
          <img className="kh-intro-sticker kh-intro-sticker-tech" src="/technology-sticker.png" alt="Technology sticker" />
        </div></div>
        <div className="kh-intro-bottom kh-mono"><span>Khaleed Mogaji © 2026</span><span>Designed with curiosity in Lagos</span></div>
      </div>
    </main>
  );

  return (
    <main className="kh-home">
      <div className="kh-stage">
        <div className="kh-stage-main">
          <div className="kh-tv">
            <div className="kh-tv-antenna" aria-hidden="true"><span /><span /></div>
            <div className="kh-tv-stickers" aria-label="Khaleed's product design philosophy">
              {philosophyStickers.map(sticker => <button key={sticker.src} type="button" onClick={event => {
                stickerTriggerRef.current = event.currentTarget;
                setViewedSticker(sticker);
              }} aria-label={`View ${sticker.label} sticker larger`}>
                <img src={sticker.src} alt={sticker.label} />
              </button>)}
            </div>
            <div className="kh-tv-top"><span className={`kh-tv-led${power ? " is-on" : ""}`} /></div>
            <div className="kh-screen" ref={screenRef}>
              {!power ? <div className="kh-screen-off">
                  <p className="kh-mono">KM TV / POWER OFF</p>
                  <p>Ready to explore? Switch on the TV.</p>
                </div>
                : ["static", "playing"].includes(tuningPhase) ? (
                  <div className={`kh-tuning-screen is-${tuningPhase}`} aria-label="Starting KM TV" role="status">
                    <video className="kh-static-video" src={`${import.meta.env.BASE_URL}crt-static.webm`} autoPlay muted loop playsInline preload="auto" aria-hidden="true"
                      onPlaying={startStaticPlayback} onError={() => setTuningPhase("on")} />
                    <span className="kh-tuning-message kh-mono">STARTING KM TV...</span>
                  </div>
                ) : <div className={tuningPhase === "on" ? "kh-crt-on" : undefined}>
                  <div className="kh-screen-bar kh-mono"><span>CH {current.number} / {current.label.toUpperCase()}</span><span>● LIVE</span></div>
                  <div className="kh-screen-content" key={tunedChannel} ref={narrationContentRef}>
                    <BroadcastContent channel={tunedChannel} clip={clip} project={project} />
                  </div>
                </div>}
              <div className="kh-screen-status" role="status" aria-live="polite" aria-atomic="true">{power && tuningPhase === "idle" && actionStatus === "Email copied" ? actionStatus : ""}</div>
            </div>
            <div className="kh-tv-side-controls">
              <RemoteControl {...{ channel, selectChannel, copyEmail, actionStatus, reportAction, project, selectProject }}
                power={power && tuningPhase === "idle"} tvOn={power} togglePower={togglePower}
                narration={{ ...narration, enabled: narrationEnabled }} volume={narration.volume} setVolume={narration.setVolume}
                muted={narration.muted} setMuted={narration.setMuted} />
            </div>
            <div className="kh-tv-base">
              <span className="kh-tv-speaker" aria-hidden="true" /><span className="kh-mono">KM TV</span><span className="kh-tv-speaker" aria-hidden="true" />
            </div>
          </div>
          <div className="kh-console" aria-hidden="true">
            <div className="kh-console-top" />
            <div className="kh-console-edge" />
            <div className="kh-console-legs" />
          </div>
        </div>
      </div>
      {viewedSticker && <div className="kh-sticker-overlay" onClick={closeSticker}>
        <div className="kh-sticker-overlay-content" role="dialog" aria-modal="true" aria-label={`${viewedSticker.label} sticker`} onClick={event => event.stopPropagation()}>
          <button ref={stickerCloseRef} type="button" className="kh-sticker-close" aria-label="Close sticker preview" onClick={closeSticker}>×</button>
          <img src={viewedSticker.src} alt={viewedSticker.label} />
        </div>
      </div>}
    </main>
  );
}
