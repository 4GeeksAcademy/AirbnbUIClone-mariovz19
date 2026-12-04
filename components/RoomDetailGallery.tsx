"use client";

import { useState } from "react";
import { ListingImage } from "@/types/listing";

interface RoomDetailGalleryProps {
  images: ListingImage[];
}

export default function RoomDetailGallery({ images }: RoomDetailGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (images.length === 0) return null;

  const prev = () =>
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);

  const next = () =>
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);

  const image = images[currentIndex];

  return (
    <section aria-label="Galería de fotos" className="relative">
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#e8e0d8] to-[#d4ccc0]">
        {image && (
          <img
            src={image.url}
            alt={image.alt}
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
            loading="lazy"
          />
        )}

        {/* Anterior */}
        <button
          type="button"
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center cursor-pointer transition-colors"
          aria-label="Foto anterior"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="18,4 8,12 18,20" />
          </svg>
        </button>

        {/* Siguiente */}
        <button
          type="button"
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center cursor-pointer transition-colors"
          aria-label="Foto siguiente"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="6,4 16,12 6,20" />
          </svg>
        </button>

        {/* Contador */}
        <div className="absolute bottom-3 right-3 z-20">
          <span className="text-xs font-medium bg-white/80 px-2.5 py-1 rounded-[6px] text-[#222] shadow-sm">
            {currentIndex + 1} / {images.length}
          </span>
        </div>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full cursor-pointer ${
                i === currentIndex ? "bg-white" : "bg-white/40"
              }`}
              aria-label={`Foto ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}