import { useEffect } from "react";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiShield,
  FiX,
} from "react-icons/fi";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isRenderHosted = project.liveUrl?.includes("onrender.com");

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Case Study`}
      onClick={onClose}
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-dark-border bg-dark-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-dark-border bg-dark-card/90 px-5 py-4 sm:px-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-accent-violet/30 bg-accent-violet/10 px-2 py-0.5 font-mono text-[11px] text-accent-violetLight">
                {project.year}
              </span>
              <span className="rounded border border-dark-border bg-dark-base px-2 py-0.5 font-mono text-[11px] text-editorial-muted">
                {project.category}
              </span>
              {project.badge && (
                <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-400">
                  {project.badge}
                </span>
              )}
            </div>
            <h3 className="text-lg font-extrabold text-editorial-primary sm:text-2xl">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="icon-button !h-9 !w-9 flex-shrink-0"
            aria-label="Close case study"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-editorial-muted sm:text-base">
            {project.tagline}
          </p>

          {/* Metrics Row */}
          {project.metrics?.length > 0 && (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric}
                  className="rounded-lg border border-dark-border bg-dark-base/80 px-3 py-2 text-center font-mono text-[11px] text-accent-violetLight"
                >
                  {metric}
                </div>
              ))}
            </div>
          )}

          {/* Problem / Solution / Architecture */}
          <div className="space-y-3 rounded-xl border border-dark-border bg-dark-base/70 p-4">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-violetLight">
                Problem Statement
              </span>
              <p className="mt-1 text-xs leading-relaxed text-editorial-muted sm:text-sm">
                {project.problem}
              </p>
            </div>
            <div className="border-t border-dark-border/60 pt-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-blue">
                Engineering Solution
              </span>
              <p className="mt-1 text-xs leading-relaxed text-editorial-muted sm:text-sm">
                {project.solution}
              </p>
            </div>
            {project.architecture && (
              <div className="border-t border-dark-border/60 pt-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                  <FiLayers className="h-3.5 w-3.5" />
                  System Architecture
                </span>
                <p className="mt-1 text-xs leading-relaxed text-editorial-muted sm:text-sm">
                  {project.architecture}
                </p>
              </div>
            )}
          </div>

          {/* Contributions */}
          <div>
            <span className="mb-2.5 block font-mono text-xs uppercase tracking-wider text-editorial-subtle">
              Key Technical Contributions
            </span>
            <ul className="space-y-2 text-xs text-editorial-muted sm:text-sm">
              {project.contributions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 flex-none text-accent-violetLight" />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-editorial-subtle">
              Technologies Used
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {isRenderHosted && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
              <FiClock className="h-4 w-4 flex-none" />
              <span>
                Live demo is hosted on Render free tier — first request after inactivity may take ~30s to wake.
              </span>
            </div>
          )}
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-dark-border bg-dark-card/60 px-5 py-3.5 sm:px-6">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !min-h-10 !px-4 !py-2 !text-xs"
            >
              <FiGithub className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>
          )}
          {project.adminUrl && (
            <a
              href={project.adminUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !min-h-10 !px-4 !py-2 !text-xs !border-accent-violet/30"
            >
              <FiShield className="h-4 w-4 text-accent-violetLight" />
              <span>Admin Portal</span>
              <FiArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !min-h-10 !px-4 !py-2 !text-xs"
            >
              <span>Open Live Demo</span>
              <FiExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
