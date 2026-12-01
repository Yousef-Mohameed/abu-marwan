import { FaMobileAlt, FaCreditCard } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { PAYMENT } from "@/lib/data";

const METHODS = [
  { title: "فودافون كاش", value: PAYMENT.vodafoneCash, Icon: FaMobileAlt },
  { title: "انستا باي", value: PAYMENT.instapay, Icon: FaCreditCard },
];

export default function Payment() {
  return (
    <section id="payment" className="bg-wine-950 px-6 py-20 md:px-16 md:py-24">
      <SectionHeading eyebrow="الدفع" title="طرق الدفع" />
      <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
        {METHODS.map(({ title, value, Icon }, i) => (
          <div
            key={title}
            data-aos="fade-up"
            data-aos-delay={i * 100}
            className="rounded-3xl border border-gold/20 bg-wine-900 p-7 text-center"
          >
            <Icon className="mx-auto h-8 w-8 text-gold" />
            <h3 className="mt-3 text-xl font-bold">{title}</h3>
            <p dir="ltr" className="mt-2 text-lg font-semibold text-gold-light">
              {value || "الرقم هيتضاف قريبًا"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
