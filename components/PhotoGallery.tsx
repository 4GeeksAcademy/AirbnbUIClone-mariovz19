"use client";

import { useState } from "react";
import { ListingImage } from "@/types/listing";
import PhotoLightbox from "./PhotoLightbox";

interface PhotoGalleryProps {
  images: ListingImage[];
}

export default function PhotoGallery({ images }: PhotoGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (images.length === 0) return null;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  return (
    <>
      {/* Desktop grid: 1 large + 2x2 small */}
      <div className="hidden md:grid md:grid-cols-4 md:gap-1 md:rounded-[8px] md:overflow-hidden">
        <button type="button" onClick={() => openLightbox(0)} className="col-span-2 row-span-2 relative cursor-pointer">
          <img src={images[0].url} alt={images[0].alt} className="w-full h-full object-cover" />
        </button>
        {images.slice(1, 5).map((img, i) => (
          <button key={img.id} type="button" onClick={() => openLightbox(i + 1)} className="relative cursor-pointer">
            <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
          </button>
        ))}
        <button type="button" onClick={() => openLightbox(0)} className="absolute bottom-2 right-2 z-10 bg-white rounded-[8px] px-3 py-1.5 text-sm font-medium shadow-md">
          Mostrar todas las fotos →
        </button>
      </div>

      {/* Mobile carousel */}
      <div className="md:hidden relative overflow-x-auto scrollbar-hidden snap-x snap-mandatory">
        <div className="flex gap-0">
          {images.map((img, i) => (
            <button key={img.id} type="button" onClick={() => openLightbox(i)} className="snap-start shrink-0 w-full aspect-[4/3] relative cursor-pointer">
              <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-white" : "bg-white/50"}`} />
          ))}
        </div>
      </div>

      {lightboxOpen && <PhotoLightbox images={images} startIndex={lightboxIndex} onClose={closeLightbox} />}
    </>
  );
}