import Image from "next/image";
import { FaUtensils } from "react-icons/fa";

type Props = {
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

export default function Photo({
  src,
  alt,
  sizes,
  priority,
  className = "",
  imgClassName = "",
}: Props) {
  return (
    <div className={`relative overflow-hidden bg-wine-800 ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className={`object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-center justify-center text-gold/60"
        >
          <FaUtensils className="h-10 w-10" />
        </div>
      )}
    </div>
  );
}
