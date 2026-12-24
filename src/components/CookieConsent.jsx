import React, { createContext, useContext, useEffect, useState } from "react";
import "./CookieConsent.css";

const ConsentContext = createContext(() => {});
export const useCookieSettings = () => useContext(ConsentContext);
const KEY = "portfolio-cookie-consent";

function readChoice() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "null");
    return value && typeof value.analytics === "boolean" ? value : null;
  } catch { return null; }
}

function updateAnalyticsConsent(analytics) {
  window.gtag?.("consent", "update", { analytics_storage: analytics ? "granted" : "denied" });
  if (analytics) window.loadPortfolioAnalytics?.();
  window.dispatchEvent(new CustomEvent("portfolio-consent-change", { detail: { analytics } }));
}

export default function CookieConsent() {
  const [choice, setChoice] = useState(readChoice);
  const [open, setOpen] = useState(!readChoice());
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(() => readChoice()?.analytics ?? false);

  useEffect(() => {
    const current = readChoice();
    if (current) updateAnalyticsConsent(current.analytics);
  }, []);

  const save = (allowAnalytics) => {
    const next = { essential: true, analytics: allowAnalytics, savedAt: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* consent still applies for this visit */ }
    setChoice(next); setOpen(false); setSettings(false); updateAnalyticsConsent(allowAnalytics);
  };

  return <ConsentContext.Provider value={() => { setAnalytics(choice?.analytics ?? false); setSettings(true); setOpen(true); }}>
    {open && <div className="cookie-consent" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
      <div className="cookie-consent-copy">
        <h2 id="cookie-title" style={{ color: "#F8F7F4" }}>Your privacy matters</h2>
        <p>I use Google Analytics, with your permission, to understand how visitors explore my portfolio.</p>
        {settings && <label className="cookie-consent-toggle"><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} /> Allow analytics cookies</label>}
      </div>
      <div className="cookie-consent-actions">
        {settings ? <><button className="cookie-primary" onClick={() => save(analytics)}>Save preferences</button><button onClick={() => save(false)}>Reject</button></> : <><button className="cookie-primary" onClick={() => save(true)}>Accept</button><button onClick={() => save(false)}>Reject</button></>}
      </div>
    </div>}
  </ConsentContext.Provider>;
}
