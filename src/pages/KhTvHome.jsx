import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Copy, Download, FileText, Phone, Power, Volume2, VolumeX } from "lucide-react";
import { CoffeeDrawing, NewsPresenter } from "../components/khtv/BroadcastArt";
import { useBroadcastNarration } from "../components/khtv/useBroadcastNarration";
import { resumeMeta } from "../data/experience";
import { broadcastScripts, channelClips } from "../components/khtv/broadcastScripts";
import "./KhTvHome.css";

const channels = [
  { id: "welcome", label: "Welcome", number: "00" },
  { id: "about", label: "About", number: "01" },
  { id: "work", label: "Work", number: "02" },
  { id: "experience", label: "Experience", number: "03" },
  { id: "cv", label: "CV", number: "04" },
  { id: "contact", label: "Contact", number: "05" },
];

const features = [
  { title: "LASU Campus Navigator", clip: "04-work-campus-navigator", image: "/lasu-campus-navigator-home.png", path: "/work/campus-navigator" },
  { title: "Trudit", clip: "05-work-trudit", image: "/trudit-case-study/selected-work-entry.webp", path: "/work/trudit" },
  { title: "Accountable Hour Series", clip: "06-work-accountable-hour", image: "/accountable-hour/selected-work-upload.png", path: "/work/accountable-hour" },
];

const philosophyStickers = [
  { src: "/human-centred-design-sticker.png", label: "Human-centred design" },
  { src: "/business-goals-sticker.png", label: "Business goals" },
  { src: "/technology-sticker.png", label: "Technology" },
];

const resumeUrl = "/Khaleed_Mogaji_Product_Designer_CV.pdf";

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
        <p className="kh-welcome-location">{script.paragraphs[2]}</p>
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
      <p className="kh-work-remote-hint">Use the remote to select a project and open its case study.</p>
      <div className="kh-features">
        {features.map(item => {
          const projectScript = broadcastScripts[item.clip];
          return (
            <article className={project?.clip === item.clip ? "kh-feature is-selected" : "kh-feature"} key={item.clip}>
              <img src={item.image} alt="" loading="lazy" />
              <div>
                <h3>{projectScript.heading}</h3>
                {projectScript.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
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
      {project && <>
        <img className="kh-project-preview" src={project.image} alt="" />
        <Link className="kh-screen-link" to={project.path}>Read case study <ArrowRight size={16} /></Link>
      </>}
      {channel === "cv" && <iframe className="kh-cv-preview" src={`${resumeUrl}#toolbar=0&view=FitH`} title="Resume PDF preview" />}
      {channel === "contact" && <a className="kh-contact-email" href={`mailto:${resumeMeta.email}`}>{resumeMeta.email}</a>}
    </div>
  );
}

function RemoteControl({ channel, selectChannel, power, tvOn, togglePower, narration, volume, setVolume, muted, setMuted, copyEmail, actionStatus, reportAction, returnRemote, project, selectProject }) {
  function step(direction) {
    const index = channels.findIndex(item => item.id === channel);
    selectChannel(channels[(index + direction + channels.length) % channels.length].id);
  }
  const speechPlaying = narration.status === "playing" || narration.status === "loading";
  const isDisabled = !power;
  const blockWhenOff = event => { if (isDisabled) event.preventDefault(); };
  return (
    <aside className="kh-remote" aria-label="Television remote control">
      <div className="kh-remote-brand">
        <span className="kh-mono">KH REMOTE</span>
        <button type="button" className="kh-remote-power" onClick={togglePower} aria-label={tvOn ? "Turn television off" : "Turn television on"} aria-pressed={tvOn}>
          <Power size={14} aria-hidden="true" />
        </button>
      </div>
      {narration.supported && <div className="kh-remote-broadcast-controls" role="group" aria-label="Voice-over controls">
        <button type="button" className="kh-remote-play" disabled={!narration.enabled} onClick={speechPlaying ? narration.pause : narration.play}>
          {speechPlaying ? "Pause" : narration.status === "paused" ? "Resume" : "Play voice-over"}
        </button>
        <button type="button" className="kh-remote-replay" disabled={!narration.enabled || narration.status === "idle"} onClick={narration.replay}>Replay</button>
      </div>}
      <div className="kh-remote-channels">{channels.slice(1).map(item =>
        <button key={item.id} disabled={!power} className={channel === item.id && power ? "is-active" : ""} aria-pressed={channel === item.id && power} onClick={() => selectChannel(item.id)}>
          <span>{item.number}</span>{item.label}
        </button>)}
      </div>
      {(channel === "work" || channel === "contact" || channel === "cv") && <div className="kh-remote-actions" aria-label="Channel actions">
        <span className="kh-mono">ACTIONS / {channels.find(item => item.id === channel).number}</span>
        {channel === "work" ? <>
          {features.map(item => <Link key={item.clip} aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} to={item.path} onClick={blockWhenOff}><FileText size={16} /> {item.title}</Link>)}
        </> : channel === "contact" ? <>
          <button type="button" disabled={isDisabled} onClick={copyEmail}><Copy size={16} /> Copy email</button>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeMeta.linkedin} target="_blank" rel="noreferrer" onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("LINKEDIN OPENED"); }}><LinkedInActionIcon /> Open LinkedIn</a>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeMeta.github} target="_blank" rel="noreferrer" onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("GITHUB OPENED"); }}><GitHubActionIcon /> GitHub</a>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={`tel:${resumeMeta.phone}`} onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("PHONE LINK SELECTED"); }}><Phone size={16} aria-hidden="true" /> Phone</a>
        </> : <>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeUrl} target="_blank" rel="noreferrer" onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("CV OPENED"); }}><FileText size={16} /> View CV</a>
          <a aria-disabled={isDisabled} tabIndex={isDisabled ? -1 : 0} href={resumeUrl} download onClick={event => { blockWhenOff(event); if (!isDisabled) reportAction("CV DOWNLOAD STARTED"); }}><Download size={16} /> Download CV</a>
        </>}
        <span className="kh-action-status" role="status">{actionStatus}</span>
      </div>}
      <div className="kh-remote-audio-controls" role="group" aria-label="Volume controls">
        <label className="kh-remote-volume" htmlFor="kh-tv-volume"><Volume2 size={17} aria-hidden="true" /><span>Volume</span>
          <input id="kh-tv-volume" aria-label="Narration volume" type="range" min="0" max="1" step=".05" value={volume} disabled={isDisabled} onChange={event => setVolume(Number(event.target.value))} />
        </label>
        <button type="button" className="kh-remote-mute" disabled={isDisabled} onClick={() => setMuted(!muted)} aria-pressed={muted} aria-label={muted ? "Unmute narration" : "Mute narration"}>
          {muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />} {muted ? "Unmute" : "Mute"}
        </button>
      </div>
      <div className="kh-dpad" aria-label="Channel navigation">
        <button className="kh-up" disabled={!power} aria-label="Previous channel" onClick={() => step(-1)}><ArrowUp size={17} /></button>
        <button className="kh-left" disabled={!power} aria-label="Previous channel" onClick={() => step(-1)}><ArrowLeft size={17} /></button>
        <button className="kh-right" disabled={!power} aria-label="Next channel" onClick={() => step(1)}><ArrowRight size={17} /></button>
        <button className="kh-down" disabled={!power} aria-label="Next channel" onClick={() => step(1)}><ArrowDown size={17} /></button>
        <button className="kh-dpad-center" disabled={!power} aria-label="Return to welcome" onClick={() => selectChannel("welcome")}>HOME</button>
      </div>
    </aside>
  );
}

export default function KhTvHome() {
  const location = useLocation();
  const [intro, setIntro] = useState(shouldShowIntro);
  const [channel, setChannel] = useState(channelFromHash);
  const [tunedChannel, setTunedChannel] = useState(channelFromHash);
  const [tuningPhase, setTuningPhase] = useState("idle");
  const [power, setPower] = useState(() => location.state?.turnTvOn === true);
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
    // Use the power-button gesture to wake browser speech before the tuning
    // transition finishes and the screen-matched narration begins.
    try { window.speechSynthesis?.resume(); } catch { /* Speech may be unavailable. */ }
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
    copyTimer.current = window.setTimeout(() => setActionStatus(""), 4000);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(resumeMeta.email);
      reportAction("EMAIL COPIED!");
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
    setIntro(false);
    setPower(true);
    setTuningPhase("static");
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }
  function selectChannel(id) {
    if (!power || tuningPhase !== "idle") return;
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
        <div className="kh-intro-top"><img className="kh-brand-mark" src="/khaleed-mogaji-emblem.png" alt="Khaleed Mogaji logo" /><span className="kh-mono">KHALEED MOGAJI / PRODUCT DESIGNER</span></div>
        <div className="kh-intro-body"><div>
          <p className="kh-mono">A PERSONAL PORTFOLIO BROADCAST</p>
          <h1>Welcome to my portfolio.</h1><h2>Make yourself comfortable.</h2>
          <p>I'm Khaleed, a Product Designer based in Lagos. Explore my journey, selected projects and approach to designing digital products through a different kind of portfolio experience.</p>
          <div className="kh-intro-actions">
            <button className="kh-tune" onClick={enter}>Check in <ArrowRight size={19} /></button>
          </div>
        </div><CoffeeDrawing /></div>
        <div className="kh-intro-bottom kh-mono">KM TV <span>PREMIER BROADCAST</span></div>
      </div>
    </main>
  );

  return (
    <main className="kh-home">
      <div className="kh-stage">
        <div className="kh-stage-main">
          <div className="kh-tv">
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
                  <p>Pick up the remote and press Power</p>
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
        <div className={`kh-remote-stage is-${remoteState}`}>
          {remoteState !== "ready" && <RemoteTable onPickUp={pickUpRemote} picking={remoteState === "picking"} pickupRef={pickupRef} />}
          {remoteState !== "resting" && <div className="kh-remote-panel" ref={remotePanelRef} inert={remoteState === "picking" ? true : undefined}>
            <RemoteControl {...{ channel, selectChannel, copyEmail, actionStatus, reportAction, project, selectProject }}
              power={power && tuningPhase === "idle"} tvOn={power} togglePower={togglePower}
              narration={{ ...narration, enabled: narrationEnabled }} volume={narration.volume} setVolume={narration.setVolume}
              muted={narration.muted} setMuted={narration.setMuted} />
            <button type="button" className="kh-return-between kh-mono" onClick={returnRemote}>Return remote</button>
          </div>}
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
