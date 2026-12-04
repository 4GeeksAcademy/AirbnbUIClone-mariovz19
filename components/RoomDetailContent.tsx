"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getListingById } from "@/data/listings";
import { Listing } from "@/types/listing";
import RoomDetailGallery from "./RoomDetailGallery";
import RoomDetailInfo from "./RoomDetailInfo";
import RoomDetailBookingCard from "./RoomDetailBookingCard";
import LoadingState from "./LoadingState";
import NotFoundState from "./NotFoundState";

interface RoomDetailContentProps {
  listingId: string;
}

export default function RoomDetailContent({ listingId }: RoomDetailContentProps) {
  const [loading, setLoading] = useState(true);
  const [listing, setListing] = useState<Listing | null>(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setListing(getListingById(listingId) ?? null);
      setLoading(false);
    }, 1_000);
    return () => clearTimeout(timer);
  }, [listingId]);

  if (loading) return <LoadingState />;
  if (!listing) return <NotFoundState />;

  return (
    <main className="max-w-[1440px] mx-auto">
      <nav className="px-4 py-3 text-sm" aria-label="Breadcrumb">
        <Link
          href="/catalog"
          className="flex items-center gap-1.5 text-[#717171] no-underline hover:text-[#222] transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="18,6 8,12 18,18" />
          </svg>
          <span>Volver a resultados</span>
        </Link>
      </nav>

      <RoomDetailGallery images={listing.images} />

      <section className="px-4 py-4 md:py-6" aria-label="Información del alojamiento">
        <h1 className="text-2xl font-semibold md:text-[1.75rem] text-[#222] m-0">{listing.title}</h1>
        <div className="flex flex-wrap items-center gap-1.5 mt-2 text-sm text-[#717171]">
          <span className="flex items-center gap-1 text-[#222] font-semibold">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#ff385c" aria-hidden="true">
              <polygon points="12,2 14.5,9 17,16 19.5,23" />
            </svg>
            {listing.rating.toFixed(2)}
          </span>
          <span className="text-[#717171]">·</span>
          <button type="button" className="underline cursor-pointer text-sm" aria-label={`${listing.reviewCount} reseñas`}>
            {listing.reviewCount} reseña{listing.reviewCount !== 1 ? "s" : ""}
          </button>
          <span className="text-[#717171]">·</span>
          <span className="flex items-center gap-1">{listing.location}</span>
        </div>
      </section>

      <div className="px-4 flex flex-col md:flex-row gap-6 md:gap-8">
        <div className="md:w-[65%]">
          <RoomDetailInfo listing={listing} />
        </div>
        <RoomDetailBookingCard listing={listing} />
      </div>
    </main>
  );
}