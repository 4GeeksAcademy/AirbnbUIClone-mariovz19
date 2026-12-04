"use client";

import { useState } from "react";
import { Listing } from "@/types/listing";
import { formatPrice } from "@/lib/pricing";
import GuestSelector from "./GuestSelector";
import RoomDetailPriceSummary from "./RoomDetailPriceSummary";

interface RoomDetailBookingCardProps {
  listing: Listing;
}

export default function RoomDetailBookingCard({ listing }: RoomDetailBookingCardProps) {
  const [guests, setGuests] = useState(1);

  return (
    <aside className="md:w-[35%] md:sticky md:top-20 md:self-start" aria-label="Tarjeta de reserva">
      <div className="bg-white border border-[#ddd] rounded-[12px] shadow-[0_6px_16px_rgba(0,0,0,0.12)] p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-[#222]">
              {formatPrice(listing.pricePerNight, listing.currency)}
            </span>
            <span className="text-sm text-[#717171]"> / noche</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-[#222]">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#ff385c" aria-hidden="true">
              <polygon points="12,2 14.5,9 17,16 19.5,23" />
            </svg>
            <span className="font-semibold">{listing.rating.toFixed(2)}</span>
          </div>
        </div>

        <GuestSelector guests={guests} onChange={setGuests} maxGuests={listing.maxGuests} />

        <button type="button" className="w-full bg-[#ff385c] text-white font-semibold text-base rounded-[8px] py-3.5 cursor-pointer hover:bg-[#e0314f] transition-colors">
          Reservar
        </button>
        <p className="text-[10px] text-center text-[#717171] mt-2">No se te cobrará hasta que confirmes</p>

        <RoomDetailPriceSummary pricePerNight={listing.pricePerNight} guests={guests} currency={listing.currency} />
      </div>
    </aside>
  );
}