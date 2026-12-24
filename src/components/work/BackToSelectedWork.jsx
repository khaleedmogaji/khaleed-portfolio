import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function BackToSelectedWork() {
  return (
    <div className="case-study-return-bar">
      <Link to="/#work" state={{ turnTvOn: true, returnToSelectedWork: true }} className="case-study-return-link">
        <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
        Back to Selected Work
      </Link>
    </div>
  );
}
