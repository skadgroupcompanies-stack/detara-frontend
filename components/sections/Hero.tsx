"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const play = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    play();
    document.addEventListener("visibilitychange", play);
    window.addEventListener("pointerdown", play, { once: true });

    return () => {
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pointerdown", play);
    };
  }, []);

  return (
    <section className="relative h-[100svh] max-h-[960px] min-h-[560px] overflow-hidden bg-[#0f1a2b] font-serif">
      <video ref={videoRef} className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_top] md:object-top" poster="/images/hero.jpg" autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-hidden="true">
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
      <div className="absolute inset-x-0 bottom-12 px-4 text-center text-white sm:bottom-16 md:bottom-20">
        <h1 className="mx-auto max-w-2xl text-[26px] uppercase leading-[1.08] tracking-[0.08em] sm:text-3xl md:text-[50px]">
          European Diamond Jewellery
        </h1>
        <Link
          href="/collections/jewellery"
          className="mt-4 inline-flex items-center gap-3 border border-white bg-black/30 px-7 py-2.5 text-base transition hover:bg-white hover:text-ink sm:mt-5 sm:gap-4 sm:px-10 sm:py-3 sm:text-xl md:text-2xl"
        >
          Shop Now <Icon name="arrowRight" className="size-4 sm:size-5" />
        </Link>
      </div>
    </section>
  );
}