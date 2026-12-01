import Photo from "./Photo";
import { whatsappLink, type MenuItem } from "@/lib/data";

export default function MenuCard({ name, desc, icon, src, alt }: MenuItem) {
  return (
    <div className="menu-card group overflow-hidden rounded-3xl border border-gold/15 bg-coal transition-colors duration-300 hover:border-ember/60">
      <Photo
        src={src}
        alt={alt ?? name}
        icon={icon}
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
        className="aspect-[4/3] rounded-none"
        imgClassName="transition-transform duration-700 group-hover:scale-110"
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-cream">{name}</h3>
        <p className="mt-1 min-h-12 text-sm leading-6 text-cream/65">{desc}</p>
        <a
          href={whatsappLink(`أهلاً مشويات أبو مروان، عايز أسأل عن سعر ${name}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-sm font-semibold text-gold transition hover:border-ember hover:bg-ember/10 hover:text-ember"
        >
          اسأل عن السعر ←
        </a>
      </div>
    </div>
  );
}