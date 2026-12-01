"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useScrollAnimation } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";
import MenuCard from "./MenuCard";
import { MENU } from "@/lib/data";

export default function Menu() {
  const root = useRef<HTMLElement>(null);

  useScrollAnimation(root, () => {
    gsap.from(".menu-heading", {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: ".menu-heading", start: "top 85%", once: true },
    });

    gsap.set(".menu-card", { y: 70, opacity: 0 });

    // Batch: cards entering together get staggered on every screen size
    ScrollTrigger.batch(".menu-card", {
      start: "top 88%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          overwrite: true,
        }),
    });
  });

  return (
    <section
      id="menu"
      ref={root}
      className="relative bg-charcoal px-6 py-24 md:px-16 md:py-36"
    >
      <div className="menu-heading">
        <SectionHeading eyebrow="المنيو" title="اختار على مزاجك" />
        <p className="mt-4 text-center text-sm text-cream/60">
          للأسعار والتفاصيل كلمنا على واتساب أو اتصل بينا
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MENU.map((item) => (
          <MenuCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}