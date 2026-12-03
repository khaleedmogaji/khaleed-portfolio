import React from "react";
import { ArrowUpRight } from "lucide-react";
import "./AdditionalProjectPage.css";

const captures = [
  ["page-01.png", "Opening invitation and countdown", "The landing experience introduces the couple and ceremony date."],
  ["page-02.png", "Venue and travel information", "Event location details and a Google Maps action."],
  ["page-03.png", "Du'a counter", "A recitation counter with a reset action; its count is stored in the browser."],
  ["page-04.png", "Gift collection", "Gift cards with sorting, show-more and pledge interactions."],
  ["page-06.png", "RSVP section", "An on-page attendance acknowledgement interaction."],
  ["page-07.png", "Keepsake and directions", "Invitation downloads and directions content."]
];

const interactions = [
  ["Live countdown", "Updates the time remaining to the event date."],
  ["Responsive navigation", "Menu opens, exposes its expanded state and closes after a link is selected."],
  ["Du'a counter", "Increment and reset controls; the count persists in local storage on that browser."],
  ["Gift browsing", "Sort options and show-more control update the visible gift list."],
  ["Gift pledge feedback", "Pledge buttons change their local visual state; the source does not show a server submission."],
  ["RSVP acknowledgement", "The button displays an on-page acknowledgement and disables after selection; no backend RSVP submission is present in the supplied script."],
  ["Cash gift panel", "Open and close controls reveal or hide the panel."]
];

export default function WeddingWebsite() {
  return <main className="additional-project-page wedding-project-page">
    <section className="additional-project-hero"><p>WEDDING WEBSITE · DIGITAL EXPERIENCE</p><h1>Creating a beautiful digital experience for a special occasion.</h1><div className="additional-project-intro"><p>A wedding website I designed and developed, bringing together visual presentation, information, and interactive functionality in one digital experience.</p><span>DESIGN & DEVELOPMENT</span></div></section>
    <section className="wedding-project-preview">
      <div className="wedding-project-section-heading"><span>01 / VISUAL DESIGN</span><h2>The invitation, translated into an interactive website.</h2><p>Selected screenshots from the supplied project captures. Open any image to view it at full size.</p></div>
      <div className="wedding-project-gallery">{captures.map(([file,title,caption],index)=><figure className={index===0?"wedding-capture-featured":""} key={file}><a href={`/wedding-website/${file}`} target="_blank" rel="noreferrer"><img src={`/wedding-website/${file}`} alt={`Wedding website screenshot: ${title}`} loading={index===0?"eager":"lazy"}/><span>OPEN IMAGE <ArrowUpRight size={13}/></span></a><figcaption><b>{title}</b><small>{caption}</small></figcaption></figure>)}</div>
      <p className="wedding-preview-note">The supplied captures show desktop layouts. No separate mobile screenshots or public live URL were included with the project files.</p>
    </section>
    <section className="wedding-project-interactions"><div className="wedding-project-section-heading"><span>02 / INTERACTION DETAILS</span><h2>Information with useful actions.</h2><p>These interactions are described from the supplied site source code and screenshots.</p></div><div className="wedding-interaction-list">{interactions.map(([title,detail],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div></section>
  </main>;
}
