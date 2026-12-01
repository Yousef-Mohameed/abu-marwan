import Image from "next/image";

type Props = {
  /** Real image path, e.g. "/images/kebab.jpg". If omitted, a demo placeholder shows. */
  src?: string;
  alt: string;
  emoji?: string;
  className?: string;
  priority?: boolean;
};

export default function PlaceholderImage({
  src,
  alt,
  emoji = "🍖",
  className = "",
  priority,
}: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] ${className}`}
      role="img"
      aria-label={alt}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 80vw, 50vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#ff5a1f_0%,#9a2f0e_38%,#1c1a18_80%)]">
          <span className="select-none text-[clamp(5rem,18vw,11rem)] drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
            {emoji}
          </span>
          <span className="absolute bottom-3 start-3 rounded-full bg-black/50 px-3 py-1 text-[11px] text-cream/80 backdrop-blur">
            صورة تجريبية
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-gold/20" />
    </div>
  );
}