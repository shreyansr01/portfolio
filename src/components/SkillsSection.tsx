import { memo, useEffect, useRef, useState, type FC } from "react";
import { motion } from "framer-motion";
import { techCategories, type TechItem } from "@/data/experience";
import { cn } from "@/lib/utils";

const TechPill: FC<{ item: TechItem }> = ({ item }) => {
  return (
    <span className="group/pill inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-2.5 py-1 sm:px-3 sm:py-1 text-xs sm:text-[12.5px] font-mono font-normal select-none border border-warm-400/20 dark:border-white/10 bg-warm-800/60 dark:bg-white/[0.025] text-warm-300 hover:border-warm-400/35 dark:hover:border-white/20 hover:text-warm-100 transition-colors duration-150 cursor-default">
      {item.icon && (
        <item.icon className="text-[13px] sm:text-[14px] text-warm-500 group-hover/pill:text-warm-100 transition-colors duration-150 shrink-0" />
      )}
      <span>{item.name}</span>
    </span>
  );
};

interface TechCardProps {
  category: typeof techCategories[number];
  index: number;
  isFocused?: boolean;
}

const TechCard: FC<TechCardProps> = ({ category, index, isFocused = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ delay: index * 0.04, duration: 0.3, ease: "easeOut" }}
      className={cn(
        "relative rounded-2xl border p-4 sm:p-5 flex flex-col items-start justify-start bg-warm-900 h-full w-full overflow-hidden transition-all duration-300 ease-out",
        isFocused
          ? "border-emerald-400/75 shadow-sm"
          : "border-warm-400/20 dark:border-white/[0.08] shadow-[0_1px_3px_rgba(40,35,29,0.04)] dark:shadow-none"
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-emerald-400/[0.035] transition-opacity duration-300",
          isFocused ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Card Header */}
      <h3 className="relative text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] leading-snug text-warm-100">
        {category.label}
      </h3>

      {/* Pills */}
      <div className="relative flex flex-wrap justify-start items-center gap-2 sm:gap-2.5 w-full mt-3 sm:mt-3.5">
        {category.items.map((item) => (
          <TechPill key={item.name} item={item} />
        ))}
      </div>

      {/* Optional transparent subtitle */}
      {category.subtitle && (
        <p className="mt-3.5 text-[13px] text-warm-400 leading-[1.55]">
          {category.subtitle}
        </p>
      )}
    </motion.div>
  );
};

const SkillsSection: FC = () => {
  const [isBackendFocused, setIsBackendFocused] = useState(false);
  const focusTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const triggerFocus = () => {
      setIsBackendFocused(true);
      if (focusTimeoutRef.current) clearTimeout(focusTimeoutRef.current);
      focusTimeoutRef.current = setTimeout(() => {
        setIsBackendFocused(false);
      }, 2400);
    };

    window.addEventListener("focus-skills-backend", triggerFocus);
    return () => {
      window.removeEventListener("focus-skills-backend", triggerFocus);
      if (focusTimeoutRef.current) clearTimeout(focusTimeoutRef.current);
    };
  }, []);

  return (
    <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-visible" id="skills">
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
            Skills
          </h2>
        </motion.div>

        {/* Tech Stack 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-3xl mx-auto">
          {techCategories.map((category, index) => (
            <TechCard
              key={category.label}
              category={category}
              index={index}
              isFocused={category.label === "Backend" && isBackendFocused}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(SkillsSection);
