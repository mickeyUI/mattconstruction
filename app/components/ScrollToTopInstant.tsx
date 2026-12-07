"use client";

import { useLayoutEffect } from "react";

/**
 * Immediately resets window scroll position to the top on mount, bypassing
 * CSS `scroll-smooth` on <html> during cross-page navigation.
 */
export default function ScrollToTopInstant() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return null;
}
