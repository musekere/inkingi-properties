"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayCircle } from "lucide-react";

export default function PropertyGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div>
      <div className="relative h-[320px] w-full overflow-hidden rounded-lg sm:h-[440px]">
        {showVideo ? (
          <div className="flex h-full w-full items-center justify-center bg-charcoal text-ivory/70">
            <p className="text-sm">Virtual tour video would play here.</p>
          </div>
        ) : (
          <Image
            src={images[active]}
            alt={`${title} — photo ${active + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
            priority
          />
        )}
        <button
          onClick={() => setShowVideo(!showVideo)}
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-forest-dark shadow"
        >
          <PlayCircle size={16} className="text-gold" />
          {showVideo ? "View Photos" : "Virtual Tour"}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-3">
        {images.map((img, i) => (
          <button
            key={img + i}
            onClick={() => {
              setActive(i);
              setShowVideo(false);
            }}
            className={`relative h-16 overflow-hidden rounded-md border-2 sm:h-20 ${
              active === i && !showVideo ? "border-gold" : "border-transparent"
            }`}
          >
            <Image
              src={img}
              alt={`Thumbnail ${i + 1}`}
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
