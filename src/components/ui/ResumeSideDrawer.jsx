import React, { useEffect, useRef } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import "./ResumeSideDrawer.css";

const resumeUrl = "/Khaleed_Mogaji_Product_Designer_CV.pdf";

export default function ResumeSideDrawer({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus({ preventScroll: true });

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
      if (document.activeElement === dialogRef.current) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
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
      <section ref={dialogRef} className="resume-preview-dialog" role="dialog" aria-modal="true" aria-labelledby="resume-preview-title" tabIndex={-1}>
        <header className="resume-preview-header">
          <h2 id="resume-preview-title">Résumé</h2>
          <div className="resume-preview-toolbar">
            <a className="resume-preview-open" href={resumeUrl} target="_blank" rel="noopener noreferrer">
              Open PDF <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a className="resume-preview-download" href={resumeUrl} download>
              <Download size={16} aria-hidden="true" /> Download PDF
            </a>
            <button className="resume-preview-close" type="button" onClick={onClose} aria-label="Close résumé preview">
              <X size={24} aria-hidden="true" />
            </button>
          </div>
        </header>
        <iframe
          className="resume-preview-frame"
          src={`${resumeUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
          title="Khaleed Mogaji résumé PDF preview"
        />
      </section>
    </div>
  );
}
