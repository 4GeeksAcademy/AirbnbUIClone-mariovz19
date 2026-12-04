"use client";

import { useState } from "react";
import { SearchCriteria } from "@/types/listing";

interface ExpandedSearchBarProps {
  criteria: SearchCriteria;
  onSubmit?: (criteria: SearchCriteria) => void;
}

/** Barra de búsqueda expandida con campos de destino, fechas y huéspedes. */
export default function ExpandedSearchBar({ criteria, onSubmit }: ExpandedSearchBarProps) {
  const [dest, setDest] = useState(criteria.destination);
  const [checkIn, setCheckIn] = useState(criteria.checkIn || "");
  const [checkOut, setCheckOut] = useState(criteria.checkOut || "");
  const [guests, setGuests] = useState(criteria.guests);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({
      destination: dest,
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      guests: Math.max(1, guests),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-0 rounded-full border-2 border-[#222] bg-white shadow-md px-4 py-2 max-w-2xl mx-auto"
      role="search"
    >
      <div className="flex flex-col">
        <label htmlFor="search-destination" className="text-xs text-[#717171] leading-tight">Destino</label>
        <input id="search-destination" type="text" value={dest} placeholder="¿A dónde vas?" className="text-sm font-medium border-0 bg-transparent outline-none w-24" onChange={(e) => setDest(e.target.value)} />
      </div>
      <div className="border-l border-[#ddd] h-8" />
      <div className="flex flex-col">
        <label htmlFor="search-checkin" className="text-xs text-[#717171] leading-tight">Entrada</label>
        <input id="search-checkin" type="date" value={checkIn} className="text-sm border-0 bg-transparent outline-none w-24" onChange={(e) => setCheckIn(e.target.value)} />
      </div>
      <div className="border-l border-[#ddd] h-8" />
      <div className="flex flex-col">
        <label htmlFor="search-checkout" className="text-xs text-[#717171] leading-tight">Salida</label>
        <input id="search-checkout" type="date" value={checkOut} className="text-sm border-0 bg-transparent outline-none w-24" onChange={(e) => setCheckOut(e.target.value)} />
      </div>
      <div className="border-l border-[#ddd] h-8" />
      <div className="flex flex-col">
        <label htmlFor="search-guests" className="text-xs text-[#717171] leading-tight">Huéspedes</label>
        <input id="search-guests" type="number" min={1} max={16} value={guests} className="text-sm border-0 bg-transparent outline-none w-12" onChange={(e) => setGuests(Number(e.target.value))} />
      </div>
      <button type="submit" className="ml-auto w-10 h-10 rounded-full bg-[#ff385c] flex items-center justify-center" aria-label="Buscar">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <circle cx="12" cy="10" r="7" />
          <line x1="5" y1="5" x2="19" y2="5" stroke="white" strokeWidth="2.5" />
        </svg>
      </button>
    </form>
  );
}