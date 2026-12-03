import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Image as ImageIcon } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card rounded-2xl border border-border bg-surface overflow-hidden flex flex-col lg:flex-row transition-all duration-200 shadow-[0_12px_36px_-6px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_36px_-6px_rgba(0,0,0,0.4)]">
      {/* Project Visual / Screenshot Slot */}
      <div className="lg:w-1/2 bg-background border-b lg:border-b-0 lg:border-r border-border p-6 sm:p-8 flex flex-col justify-center items-center overflow-hidden">
        <Link
          to={project.caseStudyUrl}
          className="w-full aspect-[16/10] rounded-lg border border-border bg-surface overflow-hidden relative group block"
          aria-label={`View ${project.title} case study`}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} interface screenshot`}
              loading="lazy"
              className="project-card-image w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-background/50">
              <div className="w-12 h-12 rounded-full border border-border bg-surface flex items-center justify-center mb-3">
                <ImageIcon className="w-6 h-6 text-muted" />
              </div>
              <p className="text-sm font-medium text-text mb-1">{project.title} visual slot</p>
              <p className="text-xs text-muted max-w-xs">{project.imagePlaceholderNote}</p>
            </div>
          )}

          {/* Subtle hover overlay hint */}
          <div className="absolute inset-0 bg-text/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-surface/95 text-text border border-border px-3 py-1.5 rounded-md text-xs font-medium shadow-xs inline-flex items-center gap-1.5">
              <span>Read case study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </Link>
      </div>

      {/* Project Content */}
      <div className="lg:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
        <div>
          {/* Project Title */}
          <h3 className="text-h2 font-heading font-bold text-text">
            {project.title}
          </h3>

          {/* 1-Sentence Problem */}
          <div className="mt-4">
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
              The problem
            </h4>
            <p className="text-base text-text leading-relaxed">
              {project.problemSentence}
            </p>
          </div>

          {/* Role */}
          <div className="mt-4">
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
              My role
            </h4>
            <p className="text-sm text-text font-medium">
              {project.role}
            </p>
          </div>

          {/* 1-Sentence Outcome */}
          <div className="mt-4">
            <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
              Result & outcome
            </h4>
            <p className="text-sm text-muted leading-relaxed">
              {project.outcomeSentence}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-6 border-t border-border flex flex-wrap items-center gap-3">
          <Link
            to={project.caseStudyUrl}
            className="btn-primary px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span>Read case study</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span>Live app</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted" />
            </a>
          )}

          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span>Figma file</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
