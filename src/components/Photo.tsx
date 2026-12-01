import Image from "next/image";

type Props = {
  /** Image path from /public. If omitted, a fire-gradient with the icon is shown. */
  src?: string;
  alt: string;
  /** Fallback icon when there is no photo */
  icon?: string;
  /** Required by next/image so the browser downloads the right size */
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

export default function Photo({
  src,
  alt,
  icon = "🔥",
  sizes,
  priority,
  className = "",
  imgClassName = "",
}: Props) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] bg-ash ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#ff5a1f_0%,#9a2f0e_38%,#1c1a18_80%)]"
        >
          <span className="select-none text-6xl drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
            {icon}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-gold/20" />
    </div>
  );
}