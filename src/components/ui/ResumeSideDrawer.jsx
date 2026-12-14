import React, { useEffect, useRef } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import "./ResumeSideDrawer.css";

const resumeUrl = "/Khaleed_Mogaji_Product_Designer_CV.pdf";

export default function ResumeSideDrawer({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = [...(dialogRef.current?.querySelectorAll('a[href], button:not(:disabled)') || [])];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="resume-preview-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="resume-preview-dialog" role="dialog" aria-modal="true" aria-labelledby="resume-preview-title">
        <header className="resume-preview-header">
          <div>
            <p className="resume-preview-kicker">PDF PREVIEW</p>
            <h2 id="resume-preview-title">Khaleed Mogaji — Résumé</h2>
          </div>
          <button ref={closeButtonRef} className="resume-preview-close" type="button" onClick={onClose} aria-label="Close résumé preview">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="resume-preview-actions">
          <a href={resumeUrl} download>
            <Download size={15} aria-hidden="true" /> Download PDF
          </a>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
            View Full PDF <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
        <iframe className="resume-preview-frame" src={resumeUrl} title="Khaleed Mogaji résumé PDF preview" />
      </section>
    </div>
  );
}
