import { useState, useEffect, useRef, memo, type FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToElement } from "@/lib/scroll";

const Hero: FC = () => {
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      if (tooltipTimeoutRef.current) clearTimeout(tooltipTimeoutRef.current);
      setIsTooltipOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      tooltipTimeoutRef.current = setTimeout(() => {
        setIsTooltipOpen(false);
      }, 150);
    }
  };

  const handleTriggerClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (tooltipTimeoutRef.current) clearTimeout(tooltipTimeoutRef.current);
    setIsTooltipOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      if (tooltipTimeoutRef.current) clearTimeout(tooltipTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isTooltipOpen) return;

    const handlePointerDown = (e: PointerEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setIsTooltipOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsTooltipOpen(false);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener("pointerdown", handlePointerDown);
      document.addEventListener("touchstart", handlePointerDown, { passive: true });
      document.addEventListener("keydown", handleKeyDown);
    }, 10);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isTooltipOpen]);

  const scrollToTarget = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToElement(id);
    if (id === "skills") {
      window.dispatchEvent(new CustomEvent("focus-skills-backend"));
    } else if (id === "journey") {
      window.dispatchEvent(new CustomEvent("focus-journey-present"));
    }
  };

  return (
    <section id="about" className="relative w-full pt-28 pb-14 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-visible bg-transparent">
      <div id="home" className="sr-only" aria-hidden="true" />
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-xl mx-auto w-full"
        >
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.05, duration: 0.3 }}
            className="text-[36px] sm:text-[42px] md:text-[46px] lg:text-[48px] font-medium tracking-[-0.025em] text-warm-100 mb-5 sm:mb-6 leading-[1.12]"
          >
            Shreyan Sardar
          </motion.h1>

          {/* Bio & Core Narrative */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.12, duration: 0.3 }}
            className="relative text-[15.5px] sm:text-[16.5px] text-warm-300 font-normal leading-[1.6] w-full max-w-[33rem]"
          >
            {/* Mobile tap-outside barrier */}
            {isTooltipOpen && (
              <div
                className="fixed inset-0 z-40 bg-transparent sm:hidden"
                onClick={() => setIsTooltipOpen(false)}
                onTouchStart={() => setIsTooltipOpen(false)}
                aria-hidden="true"
              />
            )}

            {/* Centered Floating Tooltip (opens below trigger so it never clips under navbar) */}
            <AnimatePresence>
              {isTooltipOpen && (
                <motion.div
                  ref={tooltipRef}
                  id="agent-manager-tooltip"
                  role="tooltip"
                  initial={{ opacity: 0, y: -6, x: "-50%", scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                  exit={{ opacity: 0, y: -4, x: "-50%", scale: 0.98 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="absolute top-full left-1/2 mt-3 z-50 w-[calc(100vw-2.5rem)] sm:w-[24rem] max-w-[24rem] p-3.5 sm:p-4 rounded-2xl border border-warm-400/20 dark:border-white/10 bg-warm-900 shadow-xl dark:shadow-[0_16px_40px_rgba(0,0,0,0.7)] text-left pointer-events-auto select-none"
                >
                  <p className="text-[13.5px] sm:text-[14px] text-warm-200 font-normal leading-[1.55]">
                    I manage agents with custom rules and skills, direct how features come together, and review the result before anything ships.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-3">
              <p className="text-warm-200">
                Software engineer and{" "}
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={handleTriggerClick}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  aria-expanded={isTooltipOpen}
                  aria-describedby="agent-manager-tooltip"
                  className="text-warm-200 underline decoration-warm-400/35 dark:decoration-white/25 hover:text-emerald-400 hover:decoration-emerald-400 dark:hover:decoration-emerald-400 underline-offset-4 transition-colors duration-200 font-normal cursor-pointer inline text-left bg-transparent p-0 border-0 focus:outline-none"
                >
                  AI agent manager
                </button>{" "}
                with a{" "}
                <a
                  href="#skills"
                  onClick={(e) => scrollToTarget(e, "skills")}
                  className="text-warm-200 underline decoration-warm-400/35 dark:decoration-white/25 hover:text-emerald-400 hover:decoration-emerald-400 dark:hover:decoration-emerald-400 underline-offset-4 transition-colors duration-200 font-normal"
                >
                  backend foundation
                </a>{" "}
                in Python and Java. I direct agents to build and ship apps end-to-end.
              </p>
              <p className="text-warm-400">
                I learn by taking things down to{" "}
                <a
                  href="#journey"
                  onClick={(e) => scrollToTarget(e, "journey")}
                  className="text-warm-200 underline decoration-warm-400/35 dark:decoration-white/25 hover:text-emerald-400 hover:decoration-emerald-400 dark:hover:decoration-emerald-400 underline-offset-4 transition-colors duration-200 font-normal"
                >
                  first principles
                </a>
                —usually bouncing between backend systems, non-fiction books, and black coffee.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Hero);
