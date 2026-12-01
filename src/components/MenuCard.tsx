import Photo from "./Photo";
import { FaWhatsapp } from "react-icons/fa";
import { orderLink, type MenuItem } from "@/lib/data";

export default function MenuCard({ name, photo, index = 0 }: MenuItem & { index?: number }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      className="group overflow-hidden rounded-3xl border border-gold/15 bg-wine-900 transition-colors duration-300 hover:border-gold/60"
    >
      <Photo
        src={photo}
        alt={name}
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
        className="aspect-[4/3]"
        imgClassName="transition-transform duration-700 group-hover:scale-110"
      />
      <div className="flex items-center justify-between gap-3 p-5">
        <h4 className="text-lg font-bold text-cream md:text-xl">{name}</h4>
        <a
          href={orderLink(name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-wine-950 transition hover:scale-105"
        >
          <FaWhatsapp className="h-4 w-4" /> اطلب دلوقتي
        </a>
      </div>
    </div>
  );
}
