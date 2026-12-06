import { memo, type FC } from "react";
import projectsData from "@/data/projects.json";
import { ProjectCard, type Project } from "./ProjectCard";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const getProjectDomId = (title: string) => {
  return `project-${title.toLowerCase().replace(/'s/g, "s").replace(/[^a-z0-9]+/g, "-")}`;
};

export const ProjectsSection: FC = memo(() => {
  return (
    <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="text-left mb-6 sm:mb-8"
        >
          <h2 className="text-[26px] sm:text-[30px] md:text-[32px] font-medium text-warm-100 tracking-[-0.02em] leading-[1.18]">
            Projects
          </h2>
        </motion.div>

        {/* Grid - Featured top project spans 2 cols, remaining 6 resolve into 3 balanced rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {(projectsData as Project[]).map((project, index) => {
            const domId = getProjectDomId(project.title);
            const isFeatured = index === 0;
            return (
              <motion.div
                key={project.id}
                id={domId}
                className={cn(
                  "w-full scroll-mt-24",
                  isFeatured && "md:col-span-2"
                )}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.3, delay: isFeatured ? 0 : ((index - 1) % 2) * 0.05 }}
              >
                <ProjectCard project={project} domId={domId} featured={isFeatured} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
