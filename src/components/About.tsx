"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaFire, FaDrumstickBite } from "react-icons/fa";
import Photo from "./Photo";
import { PHOTO } from "@/lib/data";

const CHIPS = ["لحمة", "فراخ", "كفتة", "كبدة", "حواوشي"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-wine-900 px-6 py-20 md:px-16 md:py-28"
    >
      {/* soft background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -start-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -end-24 h-80 w-80 rounded-full bg-wine-600/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* photo */}
        <motion.div
          initial={{ opacity: 0, x: reduce ? 0 : 60, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* offset gold frame */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-gold/40"
          />
          {/* glow */}
          <motion.div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-gold/30 via-transparent to-orange-500/20 blur-2xl"
            animate={reduce ? undefined : { opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="group relative"
          >
            <Photo
              src={PHOTO("chefs")}
              alt="الشيفين بيبتسموا وماسكين أسياخ المشويات"
              sizes="(max-width: 768px) 92vw, 45vw"
              className="aspect-[4/5] rounded-[2rem] shadow-2xl shadow-black/50 ring-2 ring-gold/50"
              imgClassName="object-top transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-t from-wine-950/60 via-transparent to-transparent"
            />
            {/* floating fire badge */}
            <motion.div
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, -8, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -end-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold text-wine-950 shadow-[0_0_30px_rgba(217,164,65,0.6)]"
            >
              <FaFire className="h-6 w-6" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* text card */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-[2rem] border border-gold/20 bg-gradient-to-br from-wine-800/70 to-wine-950/70 p-7 text-center shadow-xl shadow-black/30 backdrop-blur md:p-10 md:text-start"
        >
          <motion.p variants={item} className="mb-2 inline-flex items-center gap-2 text-sm font-bold tracking-wide text-gold">
            <FaDrumstickBite className="h-4 w-4" /> عننا
          </motion.p>
          <motion.h2 variants={item} className="text-3xl font-black md:text-5xl">
            أبو مروان، نار وفحم وأصل
          </motion.h2>
          <motion.div
            variants={{
              hidden: { scaleX: 0 },
              show: { scaleX: 1, transition: { duration: 0.8, ease: "easeOut" } },
            }}
            style={{ transformOrigin: "right" }}
            className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-l from-gold-light to-gold md:mx-0"
          />
          <motion.p variants={item} className="mt-6 text-lg leading-9 text-cream/80">
            في كفر الولجا بنشوي على الفحم الحقيقي زي زمان. اللحمة والفراخ بتتبل صح،
            والكفتة والكبدة والحواوشي بتطلع سخنة قدامك، بنفس الطعم البلدي اللي بتحبه.
          </motion.p>
          <motion.p variants={item} className="mt-4 text-lg leading-9 text-cream/80">
            أي طلب، صغير أو كبير، نجهزه بنفس الاهتمام. اطلب من واتساب وهيوصلك سخن.
          </motion.p>
          <motion.ul variants={item} className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
            {CHIPS.map((c) => (
              <motion.li
                key={c}
                whileHover={reduce ? undefined : { scale: 1.1, y: -2 }}
                className="rounded-full border border-gold/40 bg-wine-950/50 px-4 py-1.5 text-sm font-bold text-gold-light"
              >
                {c}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
