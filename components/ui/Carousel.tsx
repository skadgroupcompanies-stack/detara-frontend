"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

export default function Carousel({
  children,
  arrows = true,
  className = "",
}: {
  children: React.ReactNode;
  arrows?: boolean;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 40);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 40);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const move = (dir: -1 | 1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: "smooth" });

  const button =
    "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-cream transition hover:bg-white disabled:pointer-events-none disabled:opacity-30 sm:grid md:size-[58px]";

  return (
    <div className="relative min-w-0">
      <div ref={track} onScroll={update} className={`no-scrollbar flex snap-x overflow-x-auto ${className}`}>
        {children}
      </div>
      {arrows && (
        <>
          <button type="button" onClick={() => move(-1)} disabled={atStart} aria-label="Previous" className={`${button} left-2 md:left-4`}>
             <Icon name="arrowLeft" />
          </button>
          <button type="button" onClick={() => move(1)} disabled={atEnd} aria-label="Next" className={`${button} right-2 md:right-4`}>
            <Icon name="arrowRight" />
          </button>
        </>
      )}
    </div>
  );
}