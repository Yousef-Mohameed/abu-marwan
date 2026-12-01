import { FaFire, FaBreadSlice, FaDrumstickBite, FaLeaf, FaUtensils, FaWhatsapp } from "react-icons/fa";
import Photo from "./Photo";
import SectionHeading from "./SectionHeading";
import MenuCard from "./MenuCard";
import { MENU, RICE_MEALS, whatsappLink } from "@/lib/data";

const ICONS = {
  fire: FaFire,
  bread: FaBreadSlice,
  chicken: FaDrumstickBite,
  leaf: FaLeaf,
  rice: FaUtensils,
};

export default function Menu() {
  return (
    <section id="menu" className="bg-wine-900 px-6 py-20 md:px-16 md:py-28">
      <SectionHeading
        eyebrow="المنيو"
        title="اختار على مزاجك"
        text="اضغط اطلب دلوقتي وهنفتحلك واتساب بالصنف جاهز. للأسعار كلمنا مباشرة."
      />

      <div className="mx-auto mt-14 max-w-6xl space-y-16">
        {MENU.map((cat) => {
          const Icon = ICONS[cat.icon];
          return (
            <div key={cat.id} id={cat.id}>
              <div className="mb-6 flex items-center gap-3" data-aos="fade-up">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-2xl font-black text-cream md:text-3xl">{cat.title}</h3>
                  <p className="text-sm text-cream/60">{cat.subtitle}</p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item, i) => (
                  <MenuCard key={item.name} {...item} index={i} />
                ))}
              </div>
            </div>
          );
        })}

        <div id="rice" data-aos="fade-up">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
              <FaUtensils className="h-6 w-6" />
            </span>
            <h3 className="text-2xl font-black text-cream md:text-3xl">{RICE_MEALS.title}</h3>
          </div>
          <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-gold/20 bg-wine-800/60 p-5 md:grid-cols-[1.2fr_1fr] md:p-8">
            <div className="grid grid-cols-2 gap-3">
              {RICE_MEALS.photos.map((p, i) => (
                <Photo
                  key={p}
                  src={p}
                  alt={`وجبة أرز ${i + 1}`}
                  sizes="(max-width: 768px) 45vw, 25vw"
                  className="aspect-[4/3] rounded-2xl"
                />
              ))}
            </div>
            <div className="text-center md:text-start">
              <p className="text-lg leading-8 text-cream/85">{RICE_MEALS.text}</p>
              <a
                href={whatsappLink("أهلاً مشويات أبو مروان، عايز أسأل عن وجبات الأرز")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-wine-950 transition hover:scale-105"
              >
                <FaWhatsapp className="h-5 w-5" /> اسأل عن وجبات الأرز
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
