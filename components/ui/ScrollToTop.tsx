"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function ScrollToTop() {
  // show the button once the page is scrolled past 600px
  const visible = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 600,
    () => false
  );

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-cream/20 bg-ink text-cream shadow-[0_4px_16px_rgba(0,0,0,0.25)] transition-colors hover:bg-cream hover:text-ink md:bottom-8 md:right-8 md:size-14"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 20V4M7 9c2.500-.5 4.500-2.500 5-5 .5 2.500 2.500 4.500 5 5" />
      </svg>
    </button>
  );
}