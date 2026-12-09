import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { scrollToElement } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", to: "#about" },
  { label: "Projects", to: "#projects" },
  { label: "Skills", to: "#skills" },
  { label: "Journey", to: "#journey" },
  { label: "Contact", to: "#contact" },
];

export default function IntelligentNavbar() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState("");
  const [openMobile, setOpenMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateNavState = () => {
      rafId = null;
      setScrolled(window.scrollY > 10);

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (isAtBottom) {
        setActive(NAV_LINKS[NAV_LINKS.length - 1].label);
        return;
      }

      let found = "";
      for (const section of NAV_LINKS) {
        const elem = document.getElementById(section.to.slice(1));
        if (elem && window.scrollY + 180 >= elem.offsetTop) {
          found = section.label;
        }
      }

      setActive(found);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateNavState();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!openMobile) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (mobileNavRef.current && !mobileNavRef.current.contains(e.target as Node)) {
        setOpenMobile(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMobile(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMobile]);

  const handleNavClick = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    setOpenMobile(false);
    const targetId = to.slice(1);
    setTimeout(() => {
      scrollToElement(targetId);
    }, 50);
  };

  return (
    <>
      <div className="fixed z-50 top-4 left-0 right-0 flex justify-center w-full pointer-events-none px-4">
        {/* Desktop: always-visible slim pill */}
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={cn(
            "hidden md:flex items-center gap-1.5 px-2.5 py-1.5 pointer-events-auto rounded-full transition-all duration-500",
            "backdrop-blur-3xl border border-warm-400/20 dark:border-white/10 backdrop-saturate-[180%]",
            scrolled
              ? "bg-[#F7F5F0]/85 dark:bg-[#151413]/80 shadow-[0_8px_30px_rgba(40,35,29,0.08),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "bg-[#F7F5F0]/70 dark:bg-[#151413]/60 shadow-[0_4px_20px_rgba(40,35,29,0.05),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.04)]"
          )}
          role="navigation"
        >
          {NAV_LINKS.map((nav) => (
            <a
              key={nav.label}
              href={nav.to}
              onClick={(e) => handleNavClick(e, nav.to)}
              className={cn(
                "px-3 py-1.5 text-xs font-mono tracking-normal font-medium rounded-full transition-all duration-200",
                active === nav.label
                  ? "text-warm-100 font-semibold"
                  : "text-warm-400 hover:text-warm-100",
                "hover:bg-warm-400/10 dark:hover:bg-white/[0.06]"
              )}
            >
              <span className="relative flex flex-col items-center justify-center">
                {nav.label}
                {active === nav.label && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute -bottom-1 left-0 right-0 mx-auto w-3/5 h-[1.5px] bg-emerald-400 rounded-full"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                      mass: 0.8,
                    }}
                  />
                )}
              </span>
            </a>
          ))}

          <div className="w-[1px] h-3.5 bg-warm-400/20 dark:bg-white/10 mx-0.5 shrink-0" />

          <button
            type="button"
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full text-warm-400 hover:text-warm-100 hover:bg-warm-400/10 dark:hover:bg-white/[0.06] transition-all duration-200 active:scale-95 flex items-center justify-center shrink-0"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            {theme === "light" ? (
              <Moon size={17} className="transition-transform duration-200 hover:-rotate-12" />
            ) : (
              <Sun size={17} className="transition-transform duration-200 hover:rotate-45" />
            )}
          </button>
        </motion.nav>

        {/* Mobile: Expanding pill with 1-tap theme toggle */}
        <nav
          ref={mobileNavRef}
          className={cn(
            "flex md:hidden flex-col w-full max-w-[260px] pointer-events-auto overflow-hidden",
            "backdrop-blur-3xl border border-warm-400/20 dark:border-white/10 backdrop-saturate-[180%] transition-[border-radius,background-color,box-shadow] duration-300",
            openMobile ? "rounded-[18px]" : "rounded-[24px]",
            scrolled
              ? "bg-[#F7F5F0]/85 dark:bg-[#151413]/80 shadow-[0_8px_30px_rgba(40,35,29,0.08),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]"
              : "bg-[#F7F5F0]/70 dark:bg-[#151413]/60 shadow-[0_4px_20px_rgba(40,35,29,0.05),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.04)]"
          )}
        >
          <div className="flex items-center justify-between w-full pl-4 pr-2 py-1.5">
            <button
              type="button"
              onClick={() => setOpenMobile((v) => !v)}
              className="flex-1 text-left text-xs font-mono font-medium text-warm-200 hover:text-warm-100 transition-colors focus:outline-none py-1.5"
              aria-label={openMobile ? "Close menu" : "Open menu"}
            >
              {openMobile ? "Close" : "Menu"}
            </button>

            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="w-8 h-8 rounded-full text-warm-400 hover:text-warm-100 hover:bg-warm-400/10 dark:hover:bg-white/[0.06] transition-colors active:scale-95 flex items-center justify-center"
                aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              >
                {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
              </button>

              <button
                type="button"
                onClick={() => setOpenMobile((v) => !v)}
                className="w-8 h-8 rounded-full text-warm-200 hover:text-warm-100 hover:bg-warm-400/10 dark:hover:bg-white/[0.06] active:scale-95 transition-colors flex items-center justify-center"
                aria-label={openMobile ? "Close menu" : "Open menu"}
              >
                <div className="relative w-3.5 h-3.5 flex items-center justify-center">
                  <motion.span
                    animate={openMobile ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute w-full h-[1.5px] bg-current rounded-full origin-center"
                  />
                  <motion.span
                    animate={openMobile ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute w-full h-[1.5px] bg-current rounded-full"
                  />
                  <motion.span
                    animate={openMobile ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute w-full h-[1.5px] bg-current rounded-full origin-center"
                  />
                </div>
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {openMobile && (
              <motion.div
                key="mobile-nav-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: 1,
                  height: "auto",
                  transition: {
                    height: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.2, ease: "easeOut" },
                  },
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                  transition: {
                    height: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.15, ease: "easeIn" },
                  },
                }}
                className="overflow-hidden w-full"
              >
                <motion.div
                  initial={{ y: -12, opacity: 0 }}
                  animate={{
                    y: 0,
                    opacity: 1,
                    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1], delay: 0.02 },
                  }}
                  exit={{
                    y: -10,
                    opacity: 0,
                    transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className="w-full border-t border-warm-400/15 dark:border-white/[0.08] px-2 py-1.5"
                >
                  <ul className="flex flex-col gap-0.5">
                    {NAV_LINKS.map((nav) => {
                      const isActive = active === nav.label;

                      return (
                        <li key={nav.label}>
                          <a
                            href={nav.to}
                            onClick={(e) => handleNavClick(e, nav.to)}
                            className={cn(
                              "flex items-center px-3 py-1.5 rounded-xl text-xs font-mono tracking-normal font-medium transition-colors duration-150 active:scale-[0.98]",
                              isActive
                                ? "text-warm-100 bg-warm-400/10 dark:bg-white/10 font-semibold"
                                : "text-warm-400 hover:text-warm-100 hover:bg-warm-400/10 dark:hover:bg-white/5"
                            )}
                          >
                            <span>{nav.label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </>
  );
}
