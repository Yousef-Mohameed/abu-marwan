import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { FACEBOOK_URL, RESTAURANT, whatsappLink } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-wine-900 px-6 py-12 text-center">
      <h3 className="text-2xl font-black text-gold">{RESTAURANT.name}</h3>
      <p className="mt-2 text-sm text-cream/65">{RESTAURANT.tagline}</p>
      <div className="mt-6 flex items-center justify-center gap-4">
        {FACEBOOK_URL ? (
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="فيسبوك"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold hover:text-wine-950"
          >
            <FaFacebookF className="h-5 w-5" />
          </a>
        ) : (
          <span
            title="لينك الفيسبوك هيتضاف قريبًا"
            aria-label="فيسبوك (قريبًا)"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/20 text-gold/40"
          >
            <FaFacebookF className="h-5 w-5" />
          </span>
        )}
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="واتساب"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-[#25D366] hover:text-white"
        >
          <FaWhatsapp className="h-5 w-5" />
        </a>
      </div>
      <p className="mt-8 text-xs text-cream/40">
        © 2026 {RESTAURANT.name} · {RESTAURANT.address}
      </p>
    </footer>
  );
}
  