export default function DemoBadge({ children = "عرض تجريبي" }: { children?: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-0.5 text-[11px] font-semibold text-gold">
      {children}
    </span>
  );
}