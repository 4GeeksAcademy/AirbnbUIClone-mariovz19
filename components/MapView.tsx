"use client";

import { Listing } from "@/types/listing";

interface MapViewProps {
  listings: Listing[];
}

export default function MapView({ listings }: MapViewProps) {
  if (listings.length === 0) return null;

  return (
    <div className="bg-[#e8e8e8] rounded-[12px] overflow-hidden min-h-[300px] flex items-center justify-center">
      <div className="text-center py-12 px-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#717171"
          strokeWidth="1.5"
          aria-hidden="true"
          className="mx-auto mb-4"
        >
          <rect x="2" y="2" width="20" height="20" rx="3" />
          <circle cx="8" cy="8" r="3" fill="#ddd" />
          <circle cx="16" cy="12" r="3" fill="#ddd" />
          <circle cx="12" cy="18" r="2.5" fill="#ddd" />
        </svg>
        <p className="text-lg font-semibold text-[#717171]">Mapa</p>
        <p className="text-sm text-[#999] mt-1">
          {listings.length} alojamiento{listings.length !== 1 ? "s" : ""} en esta zona
        </p>
      </div>
    </div>
  );
}