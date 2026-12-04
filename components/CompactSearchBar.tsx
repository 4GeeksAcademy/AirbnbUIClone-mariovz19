"use client";

import { SearchCriteria } from "@/types/listing";

interface CompactSearchBarProps {
  criteria: SearchCriteria;
  onSubmit?: (criteria: SearchCriteria) => void;
}

/** Barra de búsqueda compacta (estilo navbar Airbnb). */
export default function CompactSearchBar({ criteria, onSubmit }: CompactSearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(criteria);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-1 w-full max-w-md" role="search">
      <div className="flex items-center gap-0 rounded-full border border-[#dddddd] bg-white px-3 py-1.5 text-sm text-[#717171] w-full">
        <span className="truncate">{criteria.destination || "Cualquier destino"}</span>
        <span className="text-[#ddd]">·</span>
        <span>{criteria.checkIn || "Cualquier fecha"}</span>
        <span className="text-[#ddd]">·</span>
        <span>{criteria.guests > 1 ? `${criteria.guests} huéspedes` : "1 huésped"}</span>
        <button
          type="submit"
          className="ml-auto w-8 h-8 rounded-full bg-[#ff385c] flex items-center justify-center"
          aria-label="Buscar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
            <circle cx="12" cy="10" r="6" />
            <line x1="5" y1="5" x2="19" y2="5" stroke="white" strokeWidth="2" />
          </svg>
        </button>
      </div>
    </form>
  );
}