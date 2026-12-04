"use client";

import { formatPrice } from "@/lib/pricing";

interface BookingPanelHeaderProps {
  pricePerNight: number;
  currency: string;
  rating: number;
  reviewCount: number;
}

export default function BookingPanelHeader({
  pricePerNight,
  currency,
  rating,
  reviewCount,
}: BookingPanelHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-4">
      <div>
        <span className="text-2xl font-bold text-[#222]">
          {formatPrice(pricePerNight, currency)}
        </span>
        <span className="text-sm text-[#717171]"> / noche</span>
      </div>
      <div className="flex items-center gap-1 text-sm">
        <span>★</span>
        <span className="font-semibold">{rating.toFixed(2)}</span>
        <span className="text-[#717171]">· {reviewCount}</span>
      </div>
    </div>
  );
}