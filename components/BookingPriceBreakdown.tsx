"use client";

import { formatPrice } from "@/lib/pricing";

interface BookingPriceBreakdownProps {
  nightlyRate: number;
  nights: number;
  total: number;
  currency: string;
}

export default function BookingPriceBreakdown({
  nightlyRate,
  nights,
  total,
  currency,
}: BookingPriceBreakdownProps) {
  return (
    <div className="mt-2 text-sm space-y-1">
      <div className="flex justify-between">
        <span>
          {formatPrice(nightlyRate, currency)} x {nights} noche{nights > 1 ? "s" : ""}
        </span>
        <span>{formatPrice(total, currency)}</span>
      </div>
      <div className="flex justify-between font-semibold border-t border-[#ddd] pt-1">
        <span>Total</span>
        <span>{formatPrice(total, currency)}</span>
      </div>
      <p className="text-xs text-[#717171]">
        Simulación · No incluye tarifas de servicio reales
      </p>
    </div>
  );
}