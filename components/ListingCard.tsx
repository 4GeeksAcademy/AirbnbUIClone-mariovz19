"use client";

import Link from "next/link";
import { Listing } from "@/types/listing";
import ListingCardImage from "./ListingCardImage";
import { formatPrice } from "@/lib/pricing";

interface ListingCardProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  checkIn?: string;
  checkOut?: string;
}

export default function ListingCard({
  listing,
  isFavorite,
  onToggleFavorite,
}: ListingCardProps) {
  return (
    <Link
      href={`/rooms/${listing.id}`}
      className="group block rounded-[12px] overflow-hidden cursor-pointer no-underline"
    >
      <article className="flex flex-col">
        <ListingCardImage
          images={listing.images}
          title={listing.title}
          listingId={listing.id}
          isFavorite={isFavorite}
          isGuestFavorite={listing.isGuestFavorite}
          onToggleFavorite={onToggleFavorite}
        />

        {/* Info */}
        <div className="flex flex-col gap-0.5 px-0 py-2">
          <div className="flex items-start justify-between gap-1">
            <div className="flex flex-col">
              <h3 className="text-sm font-semibold text-[#222] line-clamp-1 m-0">
                {listing.location}
              </h3>
              <p className="text-xs text-[#717171] m-0 line-clamp-1">
                {listing.title}
              </p>
              <p className="text-xs text-[#717171] m-0">
                {listing.bedrooms} dorm. · {listing.beds} camas · {listing.bathrooms} baño{listing.bathrooms > 1 ? "s" : ""}
              </p>
            </div>
            <div className="flex items-center gap-0.5 text-xs text-[#222]">
              <span>★</span>
              <span className="font-semibold">
                {listing.rating.toFixed(2)}
              </span>
            </div>
          </div>
          <div className="text-sm font-semibold text-[#222]">
            {formatPrice(listing.pricePerNight, listing.currency)}{" "}
            <span className="text-xs text-[#717171] font-normal">/ noche</span>
          </div>
          <p className="text-xs text-[#717171] m-0">Cancelación gratuita</p>
        </div>
      </article>
    </Link>
  );
}