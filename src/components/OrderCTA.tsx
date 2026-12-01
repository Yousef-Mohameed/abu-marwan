"use client";

import { useRef } from "react";
import { gsap, useScrollAnimation } from "@/lib/gsap";
import { RESTAURANT } from "@/lib/data";

export default function OrderCTA() {
  const root = useRef<HTMLElement>(null);

  useScrollAnimation(root, () => {
    gsap.from(".cta-in", {
      y: 50,
      opacity: 0,
      scale: 0.95,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
    });
  });

  const href = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(
    RESTAURANT.whatsappMessage
  )}`;

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-gradient-to-b from-charcoal to-coal px-6 py-24 text-center md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[50vmin] w-[50vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/20 blur-[100px]" />

      <div className="relative">
        <h2 className="cta-in text-4xl font-black md:text-6xl">
          جعت؟ <span className="text-gold">اطلب دلوقتي</span>
        </h2>
        <p className="cta-in mx-auto mt-4 max-w-md text-cream/75">
          ابعتلنا طلبك على واتساب ويوصلك سخن على النار.
        </p>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-in pulse-ring mt-8 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-10 py-4 text-xl font-bold text-charcoal transition hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
            <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.04L2 22l5.1-1.55A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.33-2 1.4-.52.07-1.17.1-1.89-.12a17 17 0 0 1-1.71-.63c-3-1.3-4.95-4.32-5.1-4.52-.15-.2-1.22-1.62-1.22-3.1s.77-2.2 1.05-2.5c.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.52.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.32.38-.45.5-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.05 1.13 1 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.82 2.02.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
          </svg>
          اطلب عبر واتساب
        </a>

        <p className="cta-in mt-4 text-xs text-cream/45">
          (الرقم تجريبي، غيّره من <code dir="ltr">lib/data.ts</code>)
        </p>
      </div>
    </section>
  );
}