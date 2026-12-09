import { useEffect, useState, type FC } from "react";
import { getKolkataTime } from "@/lib/time";

const XIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2H21l-6.9 7.897L22.2 22h-6.828l-5.338-6.894L3.99 22H1.23l7.39-8.47L1 2h6.99l4.88 6.302L18.244 2Zm-1.2 18h1.527L6.164 3.44H4.522L17.044 20Z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M21 0h-18c-1.657 0-3 1.343-3 3v18c0 1.657 1.343 3 3 3h18c1.657 0 3-1.343 3-3v-18c0-1.657-1.343-3-3-3zm-13 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const FileTextIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </svg>
);

const FOOTER_LINKS = [
  {
    name: "Email",
    href: "mailto:shreyansardar427@gmail.com",
    icon: MailIcon,
  },
  {
    name: "Resume",
    href: "/Shreyan_Sardar_Resume.pdf#navpanes=0&pagemode=none&zoom=80",
    icon: FileTextIcon,
  },
  {
    name: "GitHub",
    href: "https://github.com/shreyansr01",
    icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/shreyansardar",
    icon: LinkedInIcon,
  },
  {
    name: "X",
    href: "https://x.com/shreyansr01",
    icon: XIcon,
  },
];

const Footer: FC = () => {
  const [kolkataTime, setKolkataTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => setKolkataTime(getKolkataTime());
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer id="contact" className="relative z-10 pt-10 sm:pt-14 pb-0 bg-transparent overflow-hidden border-t border-warm-400/10 dark:border-white/[0.05]">
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-[26px] sm:text-[30px] md:text-[32px] font-medium text-warm-100 mb-2.5 tracking-[-0.02em] text-center leading-[1.18]">
          Open to remote roles<span className="text-emerald-500">.</span>
        </h2>
        <p className="text-[14px] sm:text-[14.5px] text-warm-400 text-center max-w-lg mb-5 leading-[1.55]">
          Reach out about backend, product, or AI agent manager roles.
        </p>

        {/* Unified Links Row */}
        <div className="flex flex-wrap justify-center gap-2">
          {FOOTER_LINKS.map((link) => {
            const isMailto = link.href.startsWith("mailto:");
            return (
              <a
                key={link.name}
                href={link.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                className="group inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full border border-warm-400/25 bg-warm-900 text-warm-200 hover:bg-warm-50 hover:text-warm-950 hover:border-warm-50 transition-colors duration-200 text-xs font-mono font-medium tracking-wide"
              >
                <link.icon className="w-3.5 h-3.5 shrink-0 text-warm-400 group-hover:text-warm-950 transition-colors duration-200" />
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Quiet Location & Local Time */}
        <div className="flex items-center justify-center gap-2 mt-6 mb-3 sm:mb-4 text-[11.5px] font-mono text-warm-500 tracking-wide select-none">
          <span>Kolkata, India</span>
          <span className="text-warm-600/60">·</span>
          <span className="tabular-nums">
            {kolkataTime ? kolkataTime : <span className="opacity-0">12:00 PM</span>}
          </span>
        </div>
      </div>

      {/* Calcutta Riverfront Panorama */}
      <div className="relative w-full mt-1 sm:mt-2 overflow-hidden select-none pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-8 sm:h-16 bg-gradient-to-b from-background to-transparent z-10" />

        <img
          src="/calcutta-etching.webp"
          alt="Vintage Calcutta Riverfront Etching"
          loading="lazy"
          decoding="async"
          className="w-full h-32 sm:h-56 md:h-64 object-cover object-bottom mix-blend-multiply opacity-90 dark:hidden"
        />

        <img
          src="/calcutta-etching-dark.webp"
          alt="Vintage Calcutta Riverfront Etching (Night)"
          loading="lazy"
          decoding="async"
          className="w-full h-32 sm:h-56 md:h-64 object-cover object-bottom hidden dark:block mix-blend-screen opacity-90"
        />
      </div>
    </footer>
  );
};

export default Footer;
