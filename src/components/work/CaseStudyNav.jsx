import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function CaseStudyNav({ nextProject }) {
  return (
    <div className="border-t border-subtle mt-20 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
      <Link
        to="/#work"
        state={{ turnTvOn: true, returnToSelectedWork: true }}
        className="group inline-flex items-center gap-2 text-xs uppercase tracking-widest2 text-muted hover:text-ink font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span>Return to Selected Work</span>
      </Link>

      {nextProject && (
        <Link
          to={nextProject.caseStudyUrl}
          className="group inline-flex items-center gap-3 text-right"
        >
          <div>
            <span className="text-[10px] uppercase tracking-widest3 text-muted block">
              Next Project
            </span>
            <span className="font-display text-lg sm:text-xl text-ink uppercase tracking-tight group-hover:underline underline-offset-4">
              {nextProject.title}
            </span>
          </div>
          <div className="p-2 border border-subtle group-hover:border-ink transition-colors">
            <ArrowRight className="w-4 h-4 text-ink transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      )}
    </div>
  );
}
