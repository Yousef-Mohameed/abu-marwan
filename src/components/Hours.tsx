import { FaClock, FaMapMarkerAlt, FaPhoneAlt, FaDirections } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { MAP_DIRECTIONS_URL, RESTAURANT } from "@/lib/data";

export default function Hours() {
  return (
    <section id="contact" className="bg-wine-950 px-6 py-20 md:px-16 md:py-28">
      <SectionHeading eyebrow="تواصل معانا" title="مواعيدنا وعنواننا" />
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
        <div data-aos="fade-up" className="rounded-3xl border border-gold/20 bg-wine-900 p-7 text-center">
          <FaClock className="mx-auto h-8 w-8 text-gold" />
          <h3 className="mt-4 text-xl font-bold">مواعيد الشغل</h3>
          <p className="mt-2 text-cream/80">{RESTAURANT.hours}</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="100" className="rounded-3xl border border-gold/20 bg-wine-900 p-7 text-center">
          <FaPhoneAlt className="mx-auto h-8 w-8 text-gold" />
          <h3 className="mt-4 text-xl font-bold">اتصل بينا</h3>
          <div className="mt-3 flex flex-col gap-2">
            {RESTAURANT.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                dir="ltr"
                className="rounded-full border border-gold/40 px-5 py-2 text-lg font-bold text-gold-light transition hover:bg-gold hover:text-wine-950"
              >
                {p.display}
              </a>
            ))}
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="200" className="rounded-3xl border border-gold/20 bg-wine-900 p-7 text-center">
          <FaMapMarkerAlt className="mx-auto h-8 w-8 text-gold" />
          <h3 className="mt-4 text-xl font-bold">العنوان</h3>
          <p className="mt-2 text-cream/80">{RESTAURANT.address}</p>
          <p className="text-sm text-cream/60">{RESTAURANT.addressNote}</p>
          <a
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold-light to-gold px-6 py-2.5 font-bold text-wine-950 transition hover:scale-105"
          >
            <FaDirections className="h-5 w-5" /> الاتجاهات
          </a>
        </div>
      </div>
    </section>
  );
}

