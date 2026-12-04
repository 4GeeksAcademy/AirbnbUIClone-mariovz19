"use client";

import { formatPrice } from "@/lib/pricing";

interface RoomDetailPriceSummaryProps {
  pricePerNight: number;
  guests: number;
  currency: string;
}

export default function RoomDetailPriceSummary({
  pricePerNight,
  guests,
  currency,
}: RoomDetailPriceSummaryProps) {
  const total = pricePerNight * guests;

  return (
    <div className="mt-4 pt-3 border-t border-[#ddd] text-sm text-[#717171]">
      <div className="flex justify-between">
        <span>
          {formatPrice(pricePerNight, currency)} x {guests} huésped{guests !== 1 ? "es" : ""}
        </span>
        <span>{formatPrice(total, currency)}</span>
      </div>
      <div className="flex justify-between mt-1.5 font-semibold text-[#222] border-t border-[#ddd] pt-1.5">
        <span>Total</span>
        <span>{formatPrice(total, currency)}</span>
      </div>
    </div>
  );
}