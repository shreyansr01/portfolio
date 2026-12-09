import { useEffect, useRef, useState } from "react";

interface UseTransientFocusOptions {
  eventName: string;
  matchDetail?: string;
  hash?: string;
  durationMs?: number;
}

/**
 * Triggers a temporary highlight state when a matching custom event or hashchange fires.
 */
export function useTransientFocus({
  eventName,
  matchDetail,
  hash,
  durationMs = 2400,
}: UseTransientFocusOptions): boolean {
  const [isFocused, setIsFocused] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const triggerFocus = () => {
      setIsFocused(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setIsFocused(false);
      }, durationMs);
    };

    const handleFocusEvent = (e: Event) => {
      if (matchDetail === undefined) {
        triggerFocus();
        return;
      }
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail === matchDetail) {
        triggerFocus();
      }
    };

    const handleHashChange = () => {
      if (hash && window.location.hash === hash) {
        triggerFocus();
      }
    };

    window.addEventListener(eventName, handleFocusEvent);
    if (hash) {
      window.addEventListener("hashchange", handleHashChange);
    }

    return () => {
      window.removeEventListener(eventName, handleFocusEvent);
      if (hash) {
        window.removeEventListener("hashchange", handleHashChange);
      }
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [eventName, matchDetail, hash, durationMs]);

  return isFocused;
}
