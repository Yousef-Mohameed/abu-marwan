"use client";

import { useRef } from "react";
import { gsap, useScrollAnimation } from "@/lib/gsap";
import { RESTAURANT, MAP_URL, whatsappLink } from "@/lib/data";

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
          <p className="mt-3 text-sm leading-7 text-cream/70">{RESTAURANT.tagline}</p>
        </div>

        <div className="foot-col">
          <h4 className="mb-3 text-lg font-bold text-ember">📍 العنوان</h4>
          <p className="text-sm leading-7 text-cream/80">{RESTAURANT.address}</p>
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-gold underline-offset-4 hover:underline"
          >
            افتح الخريطة ←
          </a>
        </div>

        <div className="foot-col">
          <h4 className="mb-3 text-lg font-bold text-ember">📞 تواصل معنا</h4>
          <ul className="space-y-2 text-sm">
            {RESTAURANT.phones.map((p) => (
              <li key={p.tel}>
                <a
                  href={`tel:${p.tel}`}
                  dir="ltr"
                  className="inline-block text-lg font-semibold text-cream transition hover:text-gold"
                >
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-gold underline-offset-4 hover:underline"
          >
            كلمنا على واتساب ←
          </a>
        </div>
      </div>

      <p className="mt-12 text-center text-xs text-cream/40">
        © {YEAR} {RESTAURANT.name}. جميع الحقوق محفوظة.
      </p>
    </footer>
  );
}