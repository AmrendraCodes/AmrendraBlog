"use client";

import Image from "next/image";
import { useState } from "react";

export default function CaseStudyCardImage({ src, alt, fallbackClass }) {
  const [failedSrc, setFailedSrc] = useState("");
  const showFallback = !src || failedSrc === src;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={`${alt} unavailable`}
        className={`absolute inset-0 ${fallbackClass} flex items-center justify-center`}
      >
        <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white">
          Image preview unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      className="object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
