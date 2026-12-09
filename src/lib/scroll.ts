/**
 * Smoothly scrolls to a target element by DOM ID, accounting for the fixed top navbar.
 */
export function scrollToElement(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  const navOffset = window.innerWidth < 640 ? 76 : 84;
  const targetPosition = window.scrollY + target.getBoundingClientRect().top - navOffset;
  window.scrollTo({ top: Math.max(0, targetPosition), behavior: "smooth" });
}

/**
 * Normalizes a project title into a stable DOM anchor ID.
 */
export function getProjectDomId(title: string): string {
  return `project-${title.toLowerCase().replace(/'s/g, "s").replace(/[^a-z0-9]+/g, "-")}`;
}
