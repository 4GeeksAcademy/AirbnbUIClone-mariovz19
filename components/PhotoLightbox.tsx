"use client";

import { useState } from "react";
import { ListingImage } from "@/types/listing";

interface PhotoLightboxProps {
  images: ListingImage[];
  startIndex: number;
  onClose: () => void;
}

export default function PhotoLightbox({ images, startIndex, onClose }: PhotoLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const [visible, setVisible] = useState(true);

  const hide = () => { setVisible(false); onClose(); };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 flex flex-col"
      onClick={hide}
      role="dialog"
      aria-modal="true"
      aria-label="Galería de fotos"
    >
      <button type="button" onClick={hide} className="absolute top-4 right-4 z-10 text-white text-2xl leading-none cursor-pointer" aria-label="Cerrar galería">✕</button>

      <div className="flex items-center justify-center h-full">
        <button type="button" onClick={(e) => { e.stopPropagation(); setIndex(Math.max(0, index - 1)); }} className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl cursor-pointer disabled:opacity-30" aria-label="Foto anterior" disabled={index <= 0}>‹</button>

        <img src={images[index].url} alt={images[index].alt} className="max-w-full max-h-full object-contain" />

        <button type="button" onClick={(e) => { e.stopPropagation(); setIndex(Math.min(images.length - 1, index + 1)); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl cursor-pointer disabled:opacity-30" aria-label="Foto siguiente" disabled={index >= images.length - 1}>›</button>
      </div>

      <div className="flex gap-1 justify-center p-2 overflow-x-auto">
        {images.map((img, i) => (
          <button key={img.id} type="button" onClick={(e) => { e.stopPropagation(); setIndex(i); }} className={`w-12 h-12 shrink-0 rounded-[4px] border-2 ${i === index ? "border-white" : "border-transparent"}`}>
            <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}