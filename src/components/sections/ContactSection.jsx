import React, { useRef, useState } from "react";
import { ArrowUpRight, Check, CircleCheck, Copy, LoaderCircle, Send } from "lucide-react";
import "./ContactSection.css";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const emailAddress = "khaleedmogaji@gmail.com";

export default function ContactSection() {
  const sectionRef = useRef(null);
  const isSubmitting = useRef(false);
  useScrollReveal(sectionRef);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const feedbackMessage = status === "error" && !import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    ? "Your message couldn't be sent right now. Please try again, or email me directly using the address on the left."
    : feedback;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const field = document.createElement("textarea");
      field.value = emailAddress;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const didCopy = document.execCommand("copy");
      field.remove();
      setCopied(didCopy);
      if (didCopy) window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const submitForm = async (event) => {
    event.preventDefault();
    if (isSubmitting.current) return;

    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Please enter your name.";
    if (!formData.email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) nextErrors.message = "Please enter a message.";
    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      setFeedback("Your message couldn't be sent right now. Please try again, or email me directly using the address on the left.");
      return;
    }

    isSubmitting.current = true;
    setStatus("submitting");
    setFeedback("");
    try {
      const visitorEmail = formData.email.trim();
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New portfolio message from ${formData.name.trim()}`,
          from_name: "Khaleed Mogaji Portfolio",
          name: formData.name.trim(),
          email: visitorEmail,
          replyto: visitorEmail,
          message: formData.message.trim(),
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || result.body?.message || "The message could not be sent.");
      }
      setStatus("success");
      setFeedback("Thank you for reaching out. I've received your message and will reply as soon as possible, within 24 hours.");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(`${error.message || "Something went wrong while sending your message."} Your entries are still here. Please try again or email me directly.`);
    } finally {
      isSubmitting.current = false;
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="contact-editorial-section" aria-labelledby="contact-title">
      <div className="contact-editorial-inner">
        <header className="contact-editorial-header">
          <p className="contact-editorial-kicker" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>05 — CONTACT</p>
          <h2 id="contact-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>Have a product worth thinking about?</h2>
          <p data-scroll-reveal style={{ "--reveal-delay": "140ms" }}>
            Whether you're building an early-stage venture, refining a digital product, or looking for a Product Designer who understands the intersection of design and technology, let's talk.
          </p>
        </header>

        <div className="contact-editorial-columns">
          <aside className="contact-details" aria-labelledby="contact-details-title" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>
            <h3 id="contact-details-title">Connect with me</h3>
            <a
              className="contact-link contact-linkedin"
              href="https://www.linkedin.com/in/khalid-mogaji-880985213"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <div className="contact-email-block">
              <p>Prefer direct email?</p>
              <a className="contact-email-address" href={`mailto:${emailAddress}`}>{emailAddress}</a>
              <button className="contact-copy-button" type="button" onClick={copyEmail}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? "Email copied" : "Copy email"}
              </button>
            </div>

          </aside>

          <div className="contact-form-column" data-scroll-reveal style={{ "--reveal-delay": "100ms" }}>
            <h3>Send me a message</h3>
            {status === "success" ? (
              <div className="contact-form-success" role="status" aria-live="polite">
                <CircleCheck className="contact-form-success-icon" size={36} strokeWidth={1.5} aria-hidden="true" />
                <h4>Message sent successfully!</h4>
                <p>{feedback}</p>
              </div>
            ) : (
              <form className="contact-editorial-form" onSubmit={submitForm} noValidate aria-busy={status === "submitting"}>
                <div className="contact-field">
                  <label htmlFor="contact-name">Name</label>
                  <input id="contact-name" name="name" autoComplete="name" placeholder="Your name" value={formData.name} onChange={updateField} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
                  {errors.name && <span id="contact-name-error" className="contact-field-error">{errors.name}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input id="contact-email" type="email" name="email" autoComplete="email" placeholder="Your email address" value={formData.email} onChange={updateField} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
                  {errors.email && <span id="contact-email-error" className="contact-field-error">{errors.email}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" name="message" rows={5} placeholder="Tell me about your project or what you'd like to discuss..." value={formData.message} onChange={updateField} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
                  {errors.message && <span id="contact-message-error" className="contact-field-error">{errors.message}</span>}
                </div>

                {status === "error" && <p className="contact-form-feedback is-error" role="alert">{feedbackMessage}</p>}

                <button type="submit" className="contact-submit-button" disabled={status === "submitting"}>
                  {status === "submitting" ? <><LoaderCircle size={15} className="animate-spin" aria-hidden="true" /> Sending…</> : <>Send message <Send size={15} aria-hidden="true" /></>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
