"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaWhatsapp, FaPhoneAlt, FaChevronDown } from "react-icons/fa";
import { PHOTO, RESTAURANT, whatsappLink } from "@/lib/data";

const VIDEO_SRC = "/photos/hero.mp4";
const POSTER = PHOTO("mix-plate");

/** Fixed (not random) values so server and client render the same HTML. */
const EMBERS = Array.from({ length: 14 }, (_, i) => ({
  left: ((i * 37 + 11) % 97) + 1, // %
  size: 3 + ((i * 5) % 6), // px
  duration: 6 + ((i * 7) % 7), // s
  delay: (i * 0.9) % 6, // s
  drift: ((i % 2 === 0 ? 1 : -1) * (14 + ((i * 11) % 30))), // px
}));

const WORDS_TOP = ["مشويات"];
const WORDS_GOLD = ["أبو", "مروان"];

const wordVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -50 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: 0.15 + i * 0.14, type: "spring" as const, stiffness: 120, damping: 16 },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [canTilt, setCanTilt] = useState(false);

  // Scroll parallax and fade
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse tilt (desktop with a real mouse only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanTilt(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  function onMove(e: React.MouseEvent<HTMLElement>) {
    if (!canTilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative isolate overflow-hidden bg-wine-950"
    >
      {/* background media */}
      <motion.div style={{ scale: mediaScale }} className="absolute inset-0 -z-20 will-change-transform">
        {videoFailed ? (
          <Image
            src={POSTER}
            alt="طبق مشويات مشكل بالرز"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <video
            className="h-full w-full object-cover"
            src={VIDEO_SRC}
            poster={POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
          />
        )}
      </motion.div>

      {/* dark burgundy overlays for readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-950/75 via-wine-900/55 to-wine-950/90" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(26,4,9,0.35)_0%,rgba(26,4,9,0.7)_100%)]" />

      {/* breathing fire glow from the bottom */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-[6] h-2/5 bg-[radial-gradient(ellipse_at_bottom,rgba(234,88,12,0.35),transparent_70%)]"
          animate={{ opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* rising embers */}
      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
          {EMBERS.map((e, i) => (
            <motion.span
              key={i}
              className="absolute bottom-[-12px] rounded-full bg-gradient-to-t from-orange-500 to-gold-light shadow-[0_0_10px_3px_rgba(251,146,60,0.7)]"
              style={{ left: `${e.left}%`, width: e.size, height: e.size }}
              initial={{ y: 0, x: 0, opacity: 0, scale: 1 }}
              animate={{
                y: [0, -900],
                x: [0, e.drift, -e.drift / 2],
                opacity: [0, 0.9, 0.9, 0],
                scale: [1, 1.2, 0.4],
              }}
              transition={{ duration: e.duration, delay: e.delay, repeat: Infinity, ease: "easeOut" }}
            />
          ))}
        </div>
      )}

      {/* content (3D tilt + scroll fade) */}
      <motion.div
        style={{ y: textY, opacity: textOpacity, perspective: 1000 }}
        className="relative mx-auto flex min-h-[100svh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center"
      >
        <motion.div
          style={canTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full border border-gold/50 bg-wine-950/60 px-4 py-1 text-sm font-semibold text-gold-light backdrop-blur"
          >
            <span className="relative me-2 inline-flex h-2 w-2 align-middle">
              {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-400" />
            </span>
            مشويات على الفحم البلدي
          </motion.span>

          <h1
            aria-label="مشويات أبو مروان"
            className="mt-5 text-[clamp(3rem,12vw,7.5rem)] font-black leading-[1.1] [perspective:800px]"
          >
            <span className="block text-cream [text-shadow:0_4px_30px_rgba(0,0,0,0.8)]">
              {WORDS_TOP.map((w, i) => (
                <motion.span
                  key={w}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="show"
                  aria-hidden="true"
                  className="inline-block"
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="block">
              {WORDS_GOLD.map((w, i) => (
                <motion.span
                  key={w}
                  custom={i + WORDS_TOP.length}
                  variants={wordVariants}
                  initial="hidden"
                  animate="show"
                  aria-hidden="true"
                  className="mx-[0.12em] inline-block bg-gradient-to-l from-gold-light via-gold to-gold-light bg-clip-text text-transparent [filter:drop-shadow(0_4px_20px_rgba(0,0,0,0.8))]"
                >
                  {w}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.9, ease: "easeOut" }}
            className="mt-4 h-[3px] w-40 rounded-full bg-gradient-to-l from-transparent via-gold to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mx-auto mt-5 max-w-xl text-lg leading-8 text-cream [text-shadow:0_2px_16px_rgba(0,0,0,0.9)] md:text-2xl"
          >
            {RESTAURANT.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.07, boxShadow: "0 0 45px rgba(217,164,65,0.7)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-l from-gold-light to-gold px-7 py-3 text-lg font-bold text-wine-950 shadow-[0_0_30px_rgba(217,164,65,0.4)]"
            >
              <FaWhatsapp className="h-5 w-5" /> اطلب دلوقتي
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -start-1/3 w-1/3 -skew-x-12 bg-white/40 blur-sm"
                  animate={{ x: ["0%", "450%"] }}
                  transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 3.2, ease: "easeInOut" }}
                />
              )}
            </motion.a>
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.07, backgroundColor: "rgba(91,17,36,0.95)", borderColor: "rgba(240,205,126,0.9)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-wine-950/50 px-7 py-3 text-lg font-bold text-cream backdrop-blur"
            >
              شوف المنيو
            </motion.a>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            href={`tel:${RESTAURANT.phones[0].tel}`}
            className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-gold-light transition hover:text-gold"
          >
            <FaPhoneAlt className="h-4 w-4" /> {RESTAURANT.phones[0].display}
          </motion.a>
        </motion.div>
      </motion.div>

      {/* scroll-down indicator */}
      <motion.a
        href="#best"
        aria-label="انزل لتحت"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute inset-x-0 bottom-6 mx-auto flex w-fit flex-col items-center gap-1 text-gold-light/80"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-gold-light/60 p-1">
          <motion.span
            className="block h-2 w-1 rounded-full bg-gold-light"
            animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaChevronDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
