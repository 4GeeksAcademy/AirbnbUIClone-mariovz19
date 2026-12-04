"use client";

import { Listing } from "@/types/listing";
import ListingCard from "./ListingCard";

interface ListingCollectionProps {
  title?: string;
  listings: Listing[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  variant?: "carousel" | "grid";
  checkIn?: string;
  checkOut?: string;
}

export default function ListingCollection({
  title,
  listings,
  favorites,
  onToggleFavorite,
  variant = "carousel",
  checkIn,
  checkOut,
}: ListingCollectionProps) {
  if (listings.length === 0) return null;

  return (
    <section className="mb-12">
      {title && (
        <h2 className="text-left font-bold text-[1.75rem] md:text-[1.75rem] text-[1.25rem] mb-4">
          {title}
        </h2>
      )}
      {variant === "carousel" ? (
        <div className="overflow-x-auto scrollbar-hidden -mx-4 px-4">
          <div className="flex gap-4 snap-x snap-mandatory">
            {listings.map((listing) => (
              <div key={listing.id} className="snap-start shrink-0 w-[280px] md:w-[320px]">
                <ListingCard
                  listing={listing}
                  isFavorite={favorites.includes(listing.id)}
                  onToggleFavorite={onToggleFavorite}
                  checkIn={checkIn}
                  checkOut={checkOut}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              isFavorite={favorites.includes(listing.id)}
              onToggleFavorite={onToggleFavorite}
              checkIn={checkIn}
              checkOut={checkOut}
            />
          ))}
        </div>
      )}
    </section>
  );
}