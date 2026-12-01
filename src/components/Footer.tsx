"use client";

import { useRef } from "react";
import { gsap, useScrollAnimation } from "@/lib/gsap";
import { RESTAURANT } from "@/lib/data";
import DemoBadge from "./DemoBadge";

const YEAR = 2026;

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useScrollAnimation(root, () => {
    gsap.from(".foot-col", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
    });
  });

  return (
    <footer ref={root} className="border-t border-gold/15 bg-coal px-6 py-16 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div className="foot-col">
          <h3 className="text-2xl font-black text-gold">{RESTAURANT.name}</h3>
          <p className="mt-3 text-sm leading-7 text-cream/65">{RESTAURANT.tagline}</p>
          <div className="mt-4">
            <DemoBadge>موقع تجريبي</DemoBadge>
          </div>
        </div>

        <div className="foot-col">
          <h4 className="mb-3 text-lg font-bold text-ember">📍 العنوان</h4>
          <p className="text-sm leading-7 text-cream/75">{RESTAURANT.address}</p>
          <p className="mt-2 text-sm text-cream/75" dir="ltr" style={{ textAlign: "right" }}>
            {RESTAURANT.phone}
          </p>
          <a
            href={RESTAURANT.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-gold underline-offset-4 hover:underline"
          >
            افتح الخريطة ←
          </a>
        </div>

        <div className="foot-col">
          <h4 className="mb-3 text-lg font-bold text-ember">🕐 مواعيد العمل</h4>
          <ul className="space-y-2 text-sm text-cream/75">
            {RESTAURANT.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 border-b border-cream/10 pb-2">
                <span>{h.day}</span>
                <span className="text-cream">{h.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-cream/40">(المواعيد تجريبية)</p>
        </div>
      </div>

      <p className="mt-12 text-center text-xs text-cream/35">
        © {YEAR} {RESTAURANT.name} · عرض تجريبي، الصور والأسعار والبيانات غير حقيقية
      </p>
    </footer>
  );
}