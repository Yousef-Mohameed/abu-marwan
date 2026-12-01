"use client";

import { useRef } from "react";
import { gsap, useScrollAnimation } from "@/lib/gsap";
import Photo from "./Photo";
import { DISHES } from "@/lib/data";

export default function DishStory() {
  const root = useRef<HTMLElement>(null);

  useScrollAnimation(root, () => {
    const slides = gsap.utils.toArray<HTMLElement>(".dish-slide");

    // Hide every slide except the first
    gsap.set(slides.slice(1), { autoAlpha: 0, xPercent: -25 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: () => `+=${slides.length * 100}%`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
      defaults: { ease: "power2.inOut" },
    });

    slides.forEach((slide, i) => {
      if (i === 0) return;
      const label = `dish${i}`;
      tl.addLabel(label, "+=0.6"); // short hold on the previous dish
      tl.to(slides[i - 1], { autoAlpha: 0, xPercent: 25, duration: 1 }, label);
      tl.to(slide, { autoAlpha: 1, xPercent: 0, duration: 1 }, label);
    });
    tl.to({}, { duration: 0.6 }); // hold on the last dish

    // Progress bar spans the whole timeline
    gsap.fromTo(
      ".story-progress",
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${slides.length * 100}%`,
          scrub: true,
        },
      }
    );
  });

  return (
    <section
      ref={root}
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-coal"
    >
      <div className="absolute inset-x-0 top-0 z-10 px-6 pt-8 text-center">
        <p className="text-sm font-semibold text-ember">رحلة النار</p>
      </div>

      {DISHES.map((dish, i) => (
        <article
          key={dish.id}
          className="dish-slide absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 pt-10 md:flex-row md:gap-16 md:px-16"
        >
          <Photo
            src={dish.src}
            alt={dish.alt}
            sizes="(max-width: 768px) 62vw, 38vw"
            priority={i === 0}
            className="aspect-[4/5] w-[56vw] max-w-[420px] shrink-0 shadow-[0_25px_90px_-20px_rgba(255,90,31,0.5)] md:aspect-square md:w-[38vw]"
          />
          <div className="max-w-md text-center md:text-start">
            <span className="text-6xl font-black text-ember/30 md:text-8xl">
              0{i + 1}
            </span>
            <h3 className="-mt-3 text-4xl font-black text-cream md:text-6xl">
              {dish.title}
            </h3>
            <p className="mt-2 text-xl font-semibold text-gold">{dish.subtitle}</p>
            <p className="mt-4 text-base leading-8 text-cream/75 md:text-lg">
              {dish.text}
            </p>
          </div>
        </article>
      ))}

      {/* progress bar (grows from the right in RTL) */}
      <div className="absolute inset-x-6 bottom-8 h-1 rounded-full bg-cream/10 md:inset-x-16">
        <div className="story-progress h-full origin-right rounded-full bg-gradient-to-l from-ember to-gold" />
      </div>
    </section>
  );
}