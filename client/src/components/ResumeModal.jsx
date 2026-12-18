import { useEffect } from "react";
import { FiDownload, FiExternalLink, FiFileText, FiX } from "react-icons/fi";
import { profileData } from "../data/profileData";

const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sumit Kumar Resume Viewer"
      onClick={onClose}
    >
      <div
        className="flex h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-dark-border bg-dark-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-border bg-dark-card/90 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg border border-accent-violet/40 bg-accent-violet/15 text-accent-violetLight">
              <FiFileText className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-editorial-primary sm:text-base">
                {profileData.name} — Resume (PDF)
              </h3>
              <p className="font-mono text-[11px] text-editorial-muted">
                Preview in-browser or download for offline review
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profileData.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !min-h-9 !px-3 !py-1.5 !text-xs font-mono"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">Open Tab</span>
            </a>
            <a
              href={profileData.socials.resume}
              download="Sumit_Kumar_Resume.pdf"
              className="btn-primary !min-h-9 !px-3 !py-1.5 !text-xs font-mono"
            >
              <FiDownload className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="icon-button !h-9 !w-9"
              aria-label="Close resume viewer"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-dark-base">
          <iframe
            src={`${profileData.socials.resume}#view=FitH`}
            title="Sumit Kumar Resume PDF"
            className="h-full w-full border-0 bg-white"
          />
          <div className="border-t border-dark-border bg-dark-surface px-4 py-2 text-center font-mono text-[11px] text-editorial-muted sm:hidden">
            PDF preview unsupported on some mobile browsers —{" "}
            <a
              href={profileData.socials.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-violetLight underline"
            >
              open directly
            </a>{" "}
            or download above.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
