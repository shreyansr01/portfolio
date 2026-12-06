import { createElement } from "react";
import { IconType } from "react-icons";
import {
  FaJava,
  FaDocker,
  FaAws,
  FaNetworkWired,
} from "react-icons/fa6";
import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiPostman,
  SiSupabase,
  SiFirebase,
  SiVercel,
  SiRedis,
  SiApachekafka,
  SiRabbitmq,
  SiKubernetes,
  SiGithubactions,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiSqlalchemy,
  SiPydantic,
  SiSwagger,
} from "react-icons/si";

const AntigravityIcon: IconType = ({ className, style }) =>
  createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "currentColor",
      width: "1em",
      height: "1em",
      className,
      style,
      "aria-hidden": "true",
    },
    createElement("path", {
      d: "M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z",
    })
  );

export interface TechItem {
  name: string;
  icon?: IconType;
}

export interface TechCategory {
  label: string;
  subtitle?: string;
  items: TechItem[];
}

export interface TimelineEntry {
  period: string;
  description: string;
}

export const techCategories: TechCategory[] = [
  {
    label: "Backend",
    items: [
      { name: "Java", icon: FaJava },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Hibernate", icon: SiHibernate },
      { name: "Python", icon: SiPython },
      { name: "FastAPI", icon: SiFastapi },
      { name: "SQLAlchemy", icon: SiSqlalchemy },
      { name: "Pydantic", icon: SiPydantic },
    ],
  },
  {
    label: "Databases & Infra",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Docker", icon: FaDocker },
      { name: "Supabase", icon: SiSupabase },
      { name: "Firebase", icon: SiFirebase },
    ],
  },
  {
    label: "Tools & Workflow",
    items: [
      { name: "Antigravity", icon: AntigravityIcon },
      { name: "Postman", icon: SiPostman },
      { name: "Swagger", icon: SiSwagger },
      { name: "Vercel", icon: SiVercel },
    ],
    subtitle: "Frontends in React, Next.js, TypeScript & Tailwind, built via AI agents.",
  },
  {
    label: "Studying",
    items: [
      { name: "System Design", icon: FaNetworkWired },
      { name: "Redis", icon: SiRedis },
      { name: "Kafka", icon: SiApachekafka },
      { name: "RabbitMQ", icon: SiRabbitmq },
      { name: "AWS", icon: FaAws },
      { name: "CI/CD", icon: SiGithubactions },
      { name: "Kubernetes", icon: SiKubernetes },
    ],
  },
];

const LINK_CLASS =
  "text-warm-200 hover:text-emerald-400 transition-colors duration-200 underline decoration-warm-400/35 dark:decoration-white/25 hover:decoration-emerald-400 dark:hover:decoration-emerald-400 underline-offset-4 font-normal";

export const timeline: TimelineEntry[] = [
  {
    period: "2026 - Present",
    description:
      "Studying computer science from first principles—tracing how data moves from light in undersea fiber cables up to networking protocols, backend architecture, and distributed systems.",
  },
  {
    period: "2025 - 2026",
    description: `Expanded from Java (<a href="#project-springmart" class="${LINK_CLASS}">SpringMart</a>) into Python and FastAPI (<a href="#project-crate" class="${LINK_CLASS}">Crate</a>) while studying system design and DevOps. Directed AI agents to build and ship 8 apps end-to-end (including this site), with 6 deployed.`,
  },
  {
    period: "2024 - 2025",
    description: `Built <a href="#project-wrkout" class="${LINK_CLASS}">wrkout</a> to log workouts and track progressive overload, using it daily to lose 30 kg (66 lbs) in 1 year.`,
  },
  {
    period: "2021 - 2025",
    description:
      "Graduated with a B.Tech in Computer Science (8.3 CGPA). Used the Pareto (80/20) principle to focus on high-yield topics and cut exam prep in half, leaving more time to learn Java DSA patterns and solve 130+ LeetCode problems. And chill.",
  },
];
