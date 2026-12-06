/**
 * Returns Shreyan's current local time in Kolkata (IST).
 */
export function getKolkataTime(): string {
  return new Date().toLocaleTimeString("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
