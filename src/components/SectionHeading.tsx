type Props = { eyebrow: string; title: string; text?: string };

export default function SectionHeading({ eyebrow, title, text }: Props) {
  return (
    <div className="text-center" data-aos="fade-up">
      <p className="mb-2 text-sm font-bold tracking-wide text-gold">{eyebrow}</p>
      <h2 className="text-3xl font-black text-cream md:text-5xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-l from-gold-light to-gold" />
      {text ? <p className="mx-auto mt-4 max-w-xl text-cream/70">{text}</p> : null}
    </div>
  );
}
