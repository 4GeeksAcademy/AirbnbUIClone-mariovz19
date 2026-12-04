"use client";

import { FilterState } from "@/types/listing";

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  totalResults: number;
}

const AVAILABLE_FILTERS = [
  { id: "wifi", label: "WiFi" },
  { id: "kitchen", label: "Cocina" },
  { id: "ac", label: "Aire acondicionado" },
  { id: "pool", label: "Piscina" },
  { id: "parking", label: "Estacionamiento" },
  { id: "desk", label: "Espacio trabajo" },
  { id: "washer", label: "Lavadora" },
  { id: "gym", label: "Gimnasio" },
  { id: "tv", label: "TV" },
];

export default function FilterBar({
  filters,
  onChange,
  totalResults,
}: FilterBarProps) {
  const toggleAmenity = (id: string) => {
    const updated = filters.amenities.includes(id)
      ? filters.amenities.filter((a) => a !== id)
      : [...filters.amenities, id];
    onChange({ ...filters, amenities: updated });
  };

  return (
    <div className="sticky top-16 z-40 bg-white border-b border-[#ddd]">
      <div className="flex items-center gap-2 px-4 py-2 overflow-x-auto scrollbar-hidden">
        {/* Amenity chips */}
        {AVAILABLE_FILTERS.map((af) => {
          const active = filters.amenities.includes(af.id);
          return (
            <button
              key={af.id}
              type="button"
              onClick={() => toggleAmenity(af.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-medium border ${
                active
                  ? "bg-[#222] text-white border-[#222]"
                  : "bg-white text-[#222] border-[#ddd] hover:border-[#222]"
              }`}
            >
              {af.label}
            </button>
          );
        })}
        {/* More filters placeholder */}
        <button
          type="button"
          className="shrink-0 rounded-full px-3 py-1.5 text-sm font-medium bg-white text-[#222] border border-[#ddd]"
        >
          Más filtros
        </button>
        {/* Result count */}
        <span className="shrink-0 text-xs text-[#717171] ml-auto">
          {totalResults} alojamiento{totalResults !== 1 ? "s" : ""}
        </span>
      </div>
    </div>
  );
}