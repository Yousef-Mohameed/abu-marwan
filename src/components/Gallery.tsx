"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useScrollAnimation } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";
import { GALLERY } from "@/lib/data";

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;

  useScrollAnimation(root, () => {
    gsap.from(".gallery-heading", {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: ".gallery-heading", start: "top 85%", once: true },
    });

    gsap.set(".gallery-item", { y: 40, opacity: 0, scale: 0.96 });

    ScrollTrigger.batch(".gallery-item", {
      start: "top 92%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          overwrite: true,
        }),
    });
  });

  const open = (i: number, el: HTMLElement) => {
    lastTrigger.current = el;
    setActive(i);
  };

  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    setActive((i) =>
      i === null ? i : (i + dir + GALLERY.length) % GALLERY.length
    );
  }, []);

  // Keyboard + scroll lock while the lightbox is open
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // RTL: left arrow = next, right arrow = previous
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close, step]);

  return (
    <section
      id="gallery"
      ref={root}
      className="relative bg-coal px-6 py-24 md:px-16 md:py-36"
    >
      <div className="gallery-heading">
        <SectionHeading eyebrow="الصور" title="معرض الصور" />
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {GALLERY.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={(e) => open(i, e.currentTarget)}
            aria-label={`تكبير الصورة: ${photo.alt}`}
            className="gallery-item group relative aspect-square overflow-hidden rounded-2xl border border-gold/15 bg-ash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {isOpen && active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة"
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={close}
            aria-label="إغلاق"
            className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-2xl text-cream transition hover:bg-ember hover:text-charcoal"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="الصورة التالية"
            className="absolute start-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-2xl text-cream transition hover:bg-ember hover:text-charcoal md:start-8"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="الصورة السابقة"
            className="absolute end-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-2xl text-cream transition hover:bg-ember hover:text-charcoal md:end-8"
          >
            ›
          </button>

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-5xl flex-col items-center gap-3"
          >
            <div className="relative h-[72svh] w-full">
              <Image
                key={GALLERY[active].src}
                src={GALLERY[active].src}
                alt={GALLERY[active].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="rounded-xl object-contain"
              />
            </div>
            <figcaption className="text-center text-sm text-cream/75">
              {GALLERY[active].alt}
              <span className="ms-3 text-cream/40">
                {active + 1} / {GALLERY.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}