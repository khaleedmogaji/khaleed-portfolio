import React, { useState } from "react";
import "./MiniUIPlayground.css";

export default function MiniUIPlayground() {
  const [appearance, setAppearance] = useState("light");
  const [density, setDensity] = useState("comfortable");
  const [notifications, setNotifications] = useState(true);
  const [feedback, setFeedback] = useState("Your preferences are up to date.");

  const changeAppearance = value => {
    setAppearance(value);
    setFeedback(`${value === "light" ? "Light" : "Dark"} appearance selected.`);
  };
  const changeDensity = value => {
    setDensity(value);
    setFeedback(`${value === "comfortable" ? "Comfortable" : "Compact"} spacing selected.`);
  };
  const toggleNotifications = () => {
    const next = !notifications;
    setNotifications(next);
    setFeedback(`Notifications ${next ? "enabled" : "disabled"}.`);
  };

  return (
    <section className="mini-playground" aria-label="Interactive workspace preferences demo">
      <div className="mini-playground-kicker"><span>TRY A MINI INTERFACE</span><span className="mini-live-dot"/> LIVE PREVIEW</div>
      <div className="mini-workspace" data-appearance={appearance} data-density={density}>
        <div className="mini-workspace-heading">
          <div>
            <span className="mini-workspace-overline">WORKSPACE SETTINGS</span>
            <h2>Workspace Preferences</h2>
            <p>Make your workspace feel right for you.</p>
          </div>
          <span className="mini-workspace-menu" aria-hidden="true">···</span>
        </div>

        <div className="mini-controls">
          <fieldset className="mini-control-group">
            <legend>Appearance</legend>
            <div className="mini-segmented" role="group" aria-label="Workspace appearance">
              {["light", "dark"].map(option => (
                <button key={option} type="button" aria-pressed={appearance === option} onClick={() => changeAppearance(option)}>
                  {option === "light" ? "Light" : "Dark"}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mini-control-group">
            <legend>Layout</legend>
            <div className="mini-segmented" role="group" aria-label="Workspace layout density">
              {["comfortable", "compact"].map(option => (
                <button key={option} type="button" aria-pressed={density === option} onClick={() => changeDensity(option)}>
                  {option === "comfortable" ? "Comfortable" : "Compact"}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mini-notification-row">
            <span><b>Enable notifications</b><small>{notifications ? "Updates are on" : "Updates are paused"}</small></span>
            <button className="mini-switch" type="button" role="switch" aria-checked={notifications} aria-label="Enable notifications" onClick={toggleNotifications}>
              <span/>
            </button>
          </div>
        </div>

        <div className="mini-preview-content" aria-label={`${density} workspace preview, ${appearance} appearance`}>
          <span className="mini-preview-label">TODAY <i>·</i> YOUR WORKSPACE</span>
          <div className="mini-preview-row"><span className="mini-preview-icon">01</span><span><b>Product review</b><small>Design team · 10:30</small></span><i aria-hidden="true">↗</i></div>
          <div className="mini-preview-row"><span className="mini-preview-icon">02</span><span><b>Research notes</b><small>Updated just now</small></span><i aria-hidden="true">↗</i></div>
        </div>
        <div className="mini-playground-feedback" aria-live="polite"><span aria-hidden="true">✓</span>{feedback}</div>
      </div>
    </section>
  );
}
