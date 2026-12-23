"use client";

import { useEffect } from "react";

/**
 * Opening a page from the menu starts at its top. Without this, moving between
 * pages that share a layout can leave you part-way down the next page.
 * A link with a #hash keeps its own target.
 */
export function ScrollToTop() {
  useEffect(() => {
    if (window.location.hash) return;
    // Instant (the site scrolls smoothly), and again once the route has settled.
    const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
    toTop();
    const timer = window.setTimeout(toTop, 120);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
