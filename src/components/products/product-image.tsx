"use client";

import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

/**
 * Product photo from any host. It skips the Next.js optimizer, so our server
 * never downloads third-party images. The fixed ratio reserves the space, and
 * multiplying blends white photo backgrounds into the blush plate.
 */
export function ProductImage({
  src,
  name,
  eager = false,
}: {
  src: string;
  name: string;
  /** For the main image of a page, which must not wait to be on screen. */
  eager?: boolean;
}) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-accent">
      {hasFailed ? (
        <div className="flex size-full flex-col items-start justify-end gap-2 p-5 text-sm text-accent-foreground">
          <ImageOff aria-hidden="true" className="size-5" />
          <p>Imagem indisponível</p>
        </div>
      ) : (
        <Image
          src={src}
          alt={`Foto de ${name}`}
          fill
          unoptimized
          loading={eager ? "eager" : "lazy"}
          referrerPolicy="no-referrer"
          onError={() => setHasFailed(true)}
          className="object-contain p-5 mix-blend-multiply"
        />
      )}
    </div>
  );
}
