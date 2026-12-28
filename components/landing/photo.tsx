import Image from "next/image";
import { Reveal } from "./reveal";

type PhotoProps = {
  photo: { src: string; alt: string };
  sizes: string;
  /** Tailwind aspect ratio classes for the frame. */
  aspect: string;
  position?: string;
  caption?: string;
  className?: string;
  delay?: number;
};

export function Photo({
  photo,
  sizes,
  aspect,
  position = "object-center",
  caption,
  className,
  delay,
}: PhotoProps) {
  return (
    <Reveal variant="clip" className={className} delay={delay}>
      <figure>
        <div className={`photo ${aspect}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            className={`object-cover ${position}`}
          />
        </div>
        {caption ? (
          <figcaption className="small-copy mt-3 text-muted">{caption}</figcaption>
        ) : null}
      </figure>
    </Reveal>
  );
}
