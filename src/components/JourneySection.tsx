import { memo, type FC } from "react";
import { motion } from "framer-motion";
import { timeline } from "@/data/experience";
import { cn } from "@/lib/utils";
import { scrollToElement } from "@/lib/scroll";
import { useTransientFocus } from "@/lib/useTransientFocus";

const TIMELINE_LINK_CLASS =
  "text-warm-200 hover:text-emerald-400 transition-colors duration-200 underline decoration-warm-400/35 dark:decoration-white/25 hover:decoration-emerald-400 dark:hover:decoration-emerald-400 underline-offset-4 font-normal";

const JourneySection: FC = () => {
  const isPresentFocused = useTransientFocus({
    eventName: "focus-journey-present",
    hash: "#journey",
    durationMs: 2600,
  });

  return (
    <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden scroll-mt-16 sm:scroll-mt-20" id="journey">
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="text-left mb-6 sm:mb-8"
        >
          <h2 className="text-[26px] sm:text-[30px] md:text-[32px] font-medium text-warm-100 tracking-[-0.02em] leading-[1.18]">
            Journey
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative w-full">
          <div className="space-y-5 sm:space-y-6">
            {timeline.map((item, index) => {
              const isPresent = item.period.toLowerCase().includes("present");
              const highlightPresent = index === 0 && isPresentFocused;

              return (
                <div key={index} className="relative">
                  {/* Per-item vertical connector down to next node center */}
                  {index < timeline.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute left-[7.5px] top-[10px] -bottom-[30px] sm:-bottom-[34px] w-px bg-warm-400/20 dark:bg-white/10 pointer-events-none"
                    />
                  )}

                  {/* Vector SVG Node: mathematically concentric at all DPIs, flush left with heading */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-[2px] z-10 flex items-center justify-center pointer-events-none w-4 h-4"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="w-4 h-4 overflow-visible"
                      shapeRendering="geometricPrecision"
                    >
                      <circle
                        cx="8"
                        cy="8"
                        r="6.25"
                        className={cn(
                          "fill-warm-950 transition-colors duration-300",
                          highlightPresent
                            ? "stroke-emerald-400"
                            : "stroke-warm-400/30 dark:stroke-white/20"
                        )}
                        strokeWidth="1.25"
                      />
                      <circle
                        cx="8"
                        cy="8"
                        r="2.75"
                        className={
                          isPresent
                            ? "fill-emerald-400"
                            : "fill-warm-400/55 dark:fill-white/35"
                        }
                      />
                    </svg>
                  </div>

                  {/* Content Block */}
                  <div className="relative pl-7 sm:pl-10">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-20px" }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative max-w-[38rem]"
                    >
                      {/* Non-shifting focus highlight halo (hugs text block, clear of timeline rail & node) */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute -left-1.5 sm:-left-3 -right-2 sm:-right-3 -inset-y-1.5 sm:-inset-y-2.5 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] transition-opacity duration-500",
                          highlightPresent ? "opacity-100" : "opacity-0"
                        )}
                      />

                      <div className="relative z-10 h-5 flex items-center mb-0.5 sm:mb-1">
                        <span
                          className={cn(
                            "font-mono font-medium tracking-wide text-xs",
                            isPresent ? "text-emerald-400" : "text-emerald-400/90"
                          )}
                        >
                          {item.period.replace(" - ", " \u2014 ")}
                        </span>
                      </div>

                      <p
                        className={cn(
                          "relative z-10 text-[15px] sm:text-base leading-[1.6] font-normal transition-colors duration-500 ease-out",
                          highlightPresent ? "text-warm-100" : "text-warm-300"
                        )}
                      >
                        {item.segments.map((segment, segIndex) =>
                          typeof segment === "string" ? (
                            <span key={segIndex}>{segment}</span>
                          ) : (
                            <a
                              key={segIndex}
                              href={`#${segment.projectId}`}
                              className={TIMELINE_LINK_CLASS}
                              onClick={(e) => {
                                e.preventDefault();
                                scrollToElement(segment.projectId);
                                window.dispatchEvent(
                                  new CustomEvent("focus-project", { detail: segment.projectId })
                                );
                              }}
                            >
                              {segment.label}
                            </a>
                          )
                        )}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(JourneySection);
