import DemoBadge from "./DemoBadge";

type Props = {
  emoji: string;
  name: string;
  desc: string;
  price: number;
};

export default function MenuCard({ emoji, name, desc, price }: Props) {
  return (
    <div className="menu-card group rounded-3xl border border-gold/15 bg-coal p-6 transition-colors duration-300 hover:border-ember/60">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-ember/30 to-gold/10 text-5xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        {emoji}
      </div>
      <h3 className="text-2xl font-bold text-cream">{name}</h3>
      <p className="mt-1 min-h-12 text-sm leading-6 text-cream/65">{desc}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-2xl font-black text-gold">
          {price} <span className="text-sm font-semibold">ج.م</span>
        </span>
        <DemoBadge>سعر تجريبي</DemoBadge>
      </div>
    </div>
  );
}
