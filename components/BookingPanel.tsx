"use client";

import { useState } from "react";
import { Listing } from "@/types/listing";
import DateRangePicker from "./DateRangePicker";
import GuestSelector from "./GuestSelector";
import BookingPanelHeader from "./BookingPanelHeader";
import BookingPriceBreakdown from "./BookingPriceBreakdown";
import { calculateStayPrice, isValidDateRange } from "@/lib/pricing";

interface BookingPanelProps {
  listing: Listing;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export default function BookingPanel({
  listing,
  initialCheckIn,
  initialCheckOut,
  initialGuests = 1,
}: BookingPanelProps) {
  const [checkIn, setCheckIn] = useState<string | undefined>(initialCheckIn);
  const [checkOut, setCheckOut] = useState<string | undefined>(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");

  const { nightlyRate, nights, total } = calculateStayPrice(listing.pricePerNight, checkIn, checkOut);

  const handleReserve = () => {
    if (!isValidDateRange(checkIn, checkOut)) { setError("Seleccioná una fecha de entrada y salida válidas."); return; }
    if (guests > listing.maxGuests) { setError(`Capacidad máxima: ${listing.maxGuests} huéspedes.`); return; }
    setError(""); setConfirmed(true);
  };

  return (
    <div className="bg-white border border-[#ddd] rounded-[12px] shadow-[0_6px_16px_rgba(0,0,0,0.12)] p-6">
      <BookingPanelHeader pricePerNight={listing.pricePerNight} currency={listing.currency} rating={listing.rating} reviewCount={listing.reviewCount} />

      <DateRangePicker checkIn={checkIn} checkOut={checkOut} onChange={(ci, co) => { setCheckIn(ci); setCheckOut(co); setConfirmed(false); setError(""); }} />
      <GuestSelector guests={guests} onChange={(g) => { setGuests(g); setConfirmed(false); setError(""); }} maxGuests={listing.maxGuests} />

      {error && <p className="text-xs text-[#ff385c] mt-2">{error}</p>}

      <button type="button" onClick={handleReserve} className="w-full mt-4 bg-[#ff385c] text-white font-semibold text-base rounded-[8px] py-3.5 cursor-pointer">
        {confirmed ? "✓ Reserva simulada" : "Reservar"}
      </button>
      <p className="text-center text-xs text-[#717171] mt-1">
        {confirmed ? "Esta es una simulación. No se realizó ningún cargo." : "Todavía no se te cobrará"}
      </p>

      {nights > 1 && (
        <button type="button" onClick={() => setShowBreakdown(!showBreakdown)} className="w-full mt-2 text-sm text-left font-medium text-[#222] underline cursor-pointer">
          {showBreakdown ? "Ocultar" : "Mostrar"} desglose de precios
        </button>
      )}
      {showBreakdown && nights > 1 && <BookingPriceBreakdown {...{ nightlyRate, nights, total, currency: listing.currency }} />}
    </div>
  );
}