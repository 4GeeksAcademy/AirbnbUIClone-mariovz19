"use client";

import { ListingImage } from "@/types/listing";
import FavoriteButton from "./FavoriteButton";

interface ListingCardImageProps {
  images: ListingImage[];
  title: string;
  listingId: string;
  isFavorite: boolean;
  isGuestFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ListingCardImage({
  images,
  title,
  listingId,
  isFavorite,
  isGuestFavorite,
  onToggleFavorite,
}: ListingCardImageProps) {
  const mainImage = images.find((img) => img.isMain) || images[0];

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[12px]">
      <img
        src={mainImage?.url || "/images/placeholder.svg"}
        alt={mainImage?.alt || title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      <div className="absolute top-3 right-3 z-10">
        <FavoriteButton
          listingId={listingId}
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
        />
      </div>
      {isGuestFavorite && (
        <div className="absolute top-3 left-3 z-10">
          <span className="text-xs font-medium bg-white/90 px-2 py-0.5 rounded-[4px] text-[#222]">
            Favorito de huéspedes
          </span>
        </div>
      )}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-white" : "bg-white/50"}`} />
          ))}
        </div>
      )}
    </div>
  );
}