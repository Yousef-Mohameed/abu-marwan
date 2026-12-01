type Props = { eyebrow: string; title: string; className?: string };

export default function SectionHeading({ eyebrow, title, className = "" }: Props) {
  return (
    <div className={`text-center ${className}`}>
      <p className="mb-2 text-sm font-semibold tracking-wide text-ember">{eyebrow}</p>
      <h2 className="text-4xl font-black text-cream md:text-6xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-l from-ember to-gold" />
    </div>
  );
}