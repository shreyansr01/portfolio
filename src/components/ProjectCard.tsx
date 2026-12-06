import { memo, type FC, useState, useEffect, useRef } from "react";
import { ArrowUpRight, Github, BookOpen, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

export type ProjectTechDetails = {
  scope?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  imageVariant?: "landscape" | "portrait";
  techDetails?: ProjectTechDetails;
};

interface ProjectCardProps {
  project: Project;
  domId?: string;
  featured?: boolean;
}

type ProjectAction = {
  key: string;
  href: string;
  label: string;
  tooltip: string;
  icon: typeof ArrowUpRight;
  iconClassName: string;
};

const actionButtonClassName =
  "relative inline-flex h-8 w-8 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg border border-warm-400/20 bg-warm-800/60 text-warm-100 hover:bg-warm-50 hover:text-warm-950 hover:border-warm-50 transition-colors duration-200";

export const ProjectCard: FC<ProjectCardProps> = memo(({ project, domId, featured = false }) => {
  const [showInfo, setShowInfo] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const focusTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cardDomId = domId ?? `project-${project.title.toLowerCase().replace(/'s/g, "s").replace(/[^a-z0-9]+/g, "-")}`;

  useEffect(() => {
    const triggerFocus = () => {
      setIsFocused(true);
      if (focusTimeoutRef.current) clearTimeout(focusTimeoutRef.current);
      focusTimeoutRef.current = setTimeout(() => {
        setIsFocused(false);
      }, 2200);
    };

    const handleFocusEvent = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail === cardDomId) {
        triggerFocus();
      }
    };

    const checkHash = () => {
      if (window.location.hash === `#${cardDomId}`) {
        triggerFocus();
      }
    };

    window.addEventListener("focus-project", handleFocusEvent);
    window.addEventListener("hashchange", checkHash);

    return () => {
      window.removeEventListener("focus-project", handleFocusEvent);
      window.removeEventListener("hashchange", checkHash);
      if (focusTimeoutRef.current) clearTimeout(focusTimeoutRef.current);
    };
  }, [cardDomId]);

  useEffect(() => {
    if (!showInfo) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setShowInfo(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowInfo(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showInfo]);

  const actions: ProjectAction[] = [
    project.liveUrl
      ? {
          key: "live",
          href: project.liveUrl,
          label: `Open live site for ${project.title}`,
          tooltip: "Live preview",
          icon: ArrowUpRight,
          iconClassName: "transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
        }
      : null,
    project.githubUrl
      ? {
          key: "github",
          href: project.githubUrl,
          label: `View source code for ${project.title} on GitHub`,
          tooltip: "GitHub repo",
          icon: Github,
          iconClassName: "",
        }
      : null,
  ].filter(Boolean) as ProjectAction[];

  const isTerminalShot = project.imageVariant === "portrait";

  return (
    <div
      ref={cardRef}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-warm-900 transition-all duration-300 ease-out",
        featured && "md:grid md:grid-cols-2",
        isFocused
          ? "border-emerald-400/75 shadow-sm"
          : "border-warm-400/20 dark:border-white/10 shadow-[0_1px_3px_rgba(40,35,29,0.06)] dark:shadow-lg hover:border-warm-400/35 dark:hover:border-white/25 hover:shadow-md dark:hover:shadow-[0_16px_40px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.09)]"
      )}
    >
      {/* Tech Info Overlay */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute -inset-[1px] z-30 flex flex-col bg-warm-900 border border-warm-400/25 dark:border-white/15 p-4 sm:p-5 text-warm-100 info-overlay rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Overlay Header & Close Button */}
            <div className="flex items-center justify-between border-b border-warm-400/15 dark:border-white/10 pb-2.5 -mx-4 sm:-mx-5 px-4 sm:px-5 shrink-0">
              <span className="text-[15px] sm:text-[16px] font-sans font-semibold text-warm-100 tracking-[-0.015em] truncate">
                {project.title}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowInfo(false);
                }}
                className="inline-flex h-7 w-7 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-md border border-warm-400/20 bg-warm-800/70 text-warm-300 hover:border-warm-50 hover:bg-warm-50 hover:text-warm-950 transition-colors duration-150"
                aria-label="Close information overlay"
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                <X className="h-3.5 w-3.5 sm:h-3 sm:w-3 shrink-0" strokeWidth={2} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-start gap-3.5 pt-3.5 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {project.techDetails?.scope && (
                <p className="text-[13px] sm:text-[13.5px] text-warm-200 font-normal leading-[1.55]">
                  {project.techDetails.scope}
                </p>
              )}

              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md border border-warm-400/15 dark:border-white/[0.08] bg-warm-800/80 dark:bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-warm-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Wrapper */}
      <div
        className={cn(
          "relative w-full aspect-video overflow-hidden border-b border-warm-400/15 dark:border-white/[0.08]",
          featured && "md:h-full md:aspect-auto md:border-b-0 md:border-r",
          isTerminalShot ? "bg-[#141414] p-3.5 sm:p-4 flex items-center justify-center" : "bg-warm-800"
        )}
      >
        <img
          src={project.image}
          alt={project.title}
          className={cn(
            "w-full h-full transition-transform duration-500 ease-out",
            isTerminalShot ? "object-contain rounded-md" : "object-cover object-top",
            isFocused ? "scale-[1.02]" : "group-hover:scale-[1.02]"
          )}
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className={cn("relative flex flex-col flex-grow p-4 sm:p-5", featured && "md:p-6")}>
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-emerald-400/[0.035] transition-opacity duration-300",
            isFocused ? "opacity-100" : "opacity-0"
          )}
        />
        <h3 className="relative text-[17px] sm:text-[18px] font-sans font-semibold tracking-[-0.015em] text-warm-100 group-hover:text-warm-50 transition-colors duration-200 leading-snug mb-1.5">
          {project.title}
        </h3>
        <p className="relative mb-3.5 flex-grow text-[14px] sm:text-[14.5px] font-normal leading-[1.55] text-warm-300">
          {project.description}
        </p>

        <div className="relative mt-auto pt-1">
          <div className="flex items-center justify-between gap-3">
            {/* Left side: Why I Built This Action Button with Tooltip */}
            <div className="relative group/tooltip inline-flex items-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowInfo(!showInfo);
                }}
                className={cn(actionButtonClassName, "group/btn flex items-center justify-center")}
                aria-label={`Why I built ${project.title}`}
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                <BookOpen
                  className="relative z-10 h-4 w-4 sm:h-3.5 sm:w-3.5 text-warm-200 group-hover/btn:text-warm-950 transition-colors duration-200"
                  strokeWidth={1.85}
                />
              </button>

              {/* Tooltip */}
              <div
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-0 mb-2 -translate-y-1 opacity-0 transition-all duration-150 ease-out group-hover/tooltip:opacity-100 group-hover/tooltip:translate-y-0 group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:translate-y-0 z-20"
              >
                <div className="whitespace-nowrap rounded-md border border-warm-400/20 dark:border-white/10 bg-warm-800 px-2 py-[3px] text-[11px] font-sans font-medium text-warm-200 shadow-xl">
                  Why I built this
                </div>
              </div>
            </div>

            {/* Right side: Action Links with Tooltips */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {actions.map(({ key, href, label, tooltip, icon: Icon, iconClassName }) => (
                <div key={key} className="relative group/tooltip inline-flex items-center">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(actionButtonClassName, "group/btn flex items-center justify-center")}
                    aria-label={label}
                    style={{ WebkitTapHighlightColor: "transparent" }}
                  >
                    <Icon
                      className={cn(
                        "relative z-10 text-warm-200 group-hover/btn:text-warm-950 transition-colors duration-200",
                        key === "github"
                          ? "h-[15px] w-[15px] sm:h-[13px] sm:w-[13px] translate-x-[0.5px]"
                          : "h-4 w-4 sm:h-3.5 sm:w-3.5",
                        iconClassName
                      )}
                      strokeWidth={2}
                    />
                  </a>

                  {/* Tooltip */}
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full right-0 mb-2 -translate-y-1 opacity-0 transition-all duration-150 ease-out group-hover/tooltip:opacity-100 group-hover/tooltip:translate-y-0 group-focus-within/tooltip:opacity-100 group-focus-within/tooltip:translate-y-0 z-20"
                  >
                    <div className="whitespace-nowrap rounded-md border border-warm-400/20 dark:border-white/10 bg-warm-800 px-2 py-[3px] text-[11px] font-sans font-medium text-warm-200 shadow-xl">
                      {tooltip}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
