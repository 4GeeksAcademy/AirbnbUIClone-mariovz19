"use client";

import { useState } from "react";
import { Amenity } from "@/types/listing";

interface AmenitiesListProps {
  amenities: Amenity[];
}

export default function AmenitiesList({ amenities }: AmenitiesListProps) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? amenities : amenities.slice(0, 8);

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold mb-4">Qué ofrece este espacio</h2>
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 ${showAll ? "" : ""}`}>
        {visible.map((amenity) => (
          <div key={amenity.id} className="flex items-center gap-2 text-sm">
            <span className="w-5 h-5 flex items-center justify-center text-[#717171]">
              ◆
            </span>
            <span>{amenity.label}</span>
          </div>
        ))}
      </div>
      {amenities.length > 8 && !showAll && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-3 text-sm font-semibold text-[#222] underline cursor-pointer"
        >
          Mostrar todas las {amenities.length} amenidades
        </button>
      )}
    </section>
  );
}