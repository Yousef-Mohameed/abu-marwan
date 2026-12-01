import Photo from "./Photo";
import SectionHeading from "./SectionHeading";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import { BEST_SELLERS, orderLink } from "@/lib/data";

export default function BestSellers() {
  return (
    <section id="best" className="bg-wine-950 px-6 py-20 md:px-16 md:py-28">
      <SectionHeading eyebrow="الأكثر مبيعًا" title="اللي الناس بتطلبه" />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BEST_SELLERS.map((item, i) => (
          <div
            key={item.name}
            data-aos="fade-up"
            data-aos-delay={i * 100}
            className="group overflow-hidden rounded-3xl border border-gold/20 bg-wine-900 transition hover:-translate-y-1 hover:border-gold/60"
          >
            <div className="relative">
              <Photo
                src={item.photo}
                alt={item.name}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                className="aspect-[4/3]"
                imgClassName="transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-wine-950/80 px-3 py-1 text-xs font-bold text-gold-light backdrop-blur">
                <FaStar className="h-3 w-3" /> الأكثر طلبًا
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 p-5">
              <h3 className="text-xl font-bold text-cream">{item.name}</h3>
              <a
                href={orderLink(item.name)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`اطلب ${item.name}`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-110"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
