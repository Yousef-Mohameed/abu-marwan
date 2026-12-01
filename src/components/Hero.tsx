"use client";

import { useRef } from "react";
import { gsap, useScrollAnimation } from "@/lib/gsap";
import PlaceholderImage from "./PlaceholderImage";
import DemoBadge from "./DemoBadge";
import { RESTAURANT } from "@/lib/data";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const imageWrap = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useScrollAnimation(root, () => {
    const scrollTrigger = {
      trigger: root.current,
      start: "top top",
      end: "bottom top",
      scrub: 1,
    };

    // Image: scales up, tilts slightly, drifts down
    gsap.fromTo(
      imageWrap.current,
      { scale: 1, rotate: 0, yPercent: 0 },
      { scale: 1.45, rotate: -7, yPercent: 18, ease: "none", scrollTrigger }
    );

    // Headline: moves up and fades
    gsap.to(text.current, { yPercent: -35, opacity: 0, ease: "none", scrollTrigger });

    // Fire glow intensifies
    gsap.to(glow.current, { scale: 1.8, opacity: 0.9, ease: "none", scrollTrigger });

    // Intro animation on load
    gsap.from(".hero-in", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
    });
  });

  return (
    <section
      ref={root}
      className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden"
    >
      {/* fire glow */}
      <div
        ref={glow}
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/40 opacity-50 blur-[110px]"
      />

      {/* image */}
      <div
        ref={imageWrap}
        className="absolute left-1/2 top-[52%] w-[min(78vw,520px)] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <PlaceholderImage
          alt="مشويات على الفحم (صورة تجريبية)"
          emoji="🍖"
          priority
          className="aspect-square shadow-[0_30px_120px_-20px_rgba(255,90,31,0.55)]"
        />
      </div>

      {/* headline */}
      <div
        ref={text}
        className="relative z-10 px-6 text-center"
      >
        <div className="hero-in mb-4"><DemoBadge>موقع تجريبي</DemoBadge></div>
        <h1 className="hero-in text-[clamp(3rem,11vw,9rem)] font-black leading-[1.05] text-cream [text-shadow:0_6px_40px_rgba(0,0,0,0.8)]">
          مشويات
          <span className="block bg-gradient-to-l from-ember via-gold to-ember bg-clip-text text-transparent">
            أبو مروان
          </span>
        </h1>
        <p className="hero-in mx-auto mt-5 max-w-xl text-lg text-cream/85 [text-shadow:0_2px_20px_rgba(0,0,0,0.9)] md:text-2xl">
          {RESTAURANT.tagline}
        </p>
        <a
          href="#menu"
          className="hero-in mt-8 inline-block rounded-full bg-gradient-to-l from-ember to-gold px-8 py-3 text-lg font-bold text-charcoal transition hover:scale-105"
        >
          شوف المنيو
        </a>
      </div>

      <div className="absolute bottom-6 start-1/2 -translate-x-1/2 text-sm text-cream/60 rtl:translate-x-1/2">
        ↓ اسحب لتحت
      </div>
    </section>
  );
}