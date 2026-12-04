"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { FilterState, SearchCriteria } from "@/types/listing";
import { listings } from "@/data/listings";
import {
  parseSearchCriteria,
  parseFilterState,
  filterListings,
  buildSearchUrl,
} from "@/lib/search";
import SiteHeader from "@/components/SiteHeader";
import FilterBar from "@/components/FilterBar";
import ListingCard from "@/components/ListingCard";
import MapView from "@/components/MapView";
import { useFavorites } from "@/components/FavoritesProvider";

/** Parse search/filter state from the current URL search params. */
function getSearchParams(): URLSearchParams {
  try {
    return new URLSearchParams(
      typeof window !== "undefined" ? window.location.search : ""
    );
  } catch {
    return new URLSearchParams();
  }
}

export default function CatalogPage() {
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();

  const searchParams = getSearchParams();
  const criteria = parseSearchCriteria(searchParams);
  const initialFilters = parseFilterState(searchParams);

  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [showMap, setShowMap] = useState(false);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const filtered = filterListings(listings, criteria, filters);

  /* Ordenar por precio */
  const results = [...filtered].sort((a, b) =>
    sortOrder === "asc"
      ? a.pricePerNight - b.pricePerNight
      : b.pricePerNight - a.pricePerNight
  );

  const handleSearch = useCallback(
    (newCriteria: { destination: string; checkIn?: string; checkOut?: string; guests: number }) => {
      const url = buildSearchUrl(newCriteria, filters);
      router.push(url);
    },
    [filters, router]
  );

  const handleFilterChange = useCallback(
    (newFilters: FilterState) => {
      setFilters(newFilters);
      const url = buildSearchUrl(criteria, newFilters);
      router.push(url);
    },
    [criteria, router]
  );

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader
        variant="compact"
        searchCriteria={criteria}
        onSearch={handleSearch}
      />

      <FilterBar
        filters={filters}
        onChange={handleFilterChange}
        totalResults={results.length}
      />

      <main className="max-w-[1440px] mx-auto">
        {/* Mobile: toggle map/list */}
        <div className="md:hidden flex gap-2 px-4 py-2">
          <button
            type="button"
            onClick={() => setShowMap(false)}
            className={`flex-1 rounded-full py-2 text-sm font-medium ${
              !showMap
                ? "bg-[#222] text-white"
                : "bg-white text-[#222] border border-[#ddd]"
            }`}
          >
            Lista
          </button>
          <button
            type="button"
            onClick={() => setShowMap(true)}
            className={`flex-1 rounded-full py-2 text-sm font-medium ${
              showMap
                ? "bg-[#222] text-white"
                : "bg-white text-[#222] border border-[#ddd]"
            }`}
          >
            Mapa
          </button>
        </div>

        {/* ─── Cabecera de resultados: total + ordenación ─── */}
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-base md:text-lg font-bold text-[#222]">
            {results.length > 0
              ? `${results.length} alojamiento${results.length !== 1 ? "s" : ""}`
              : "Sin resultados"}
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#717171]">
              Ordenar:
            </span>
            <button
              id="sort-order"
              type="button"
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium border border-[#ddd] bg-white text-[#222] hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label={`Ordenar por precio: ${sortOrder === "asc" ? "ascendente" : "descendente"}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <line x1="12" y1="4" x2="12" y2="20" />
                <polygon
                  points="8,6 16,6 12,4"
                  fill={sortOrder === "asc" ? "#ff385c" : "#999"}
                />
                <polygon
                  points="8,18 16,18 12,20"
                  fill={sortOrder === "desc" ? "#ff385c" : "#999"}
                />
              </svg>
              <span className="whitespace-nowrap">
                Precio: {sortOrder === "asc" ? "Ascendente" : "Descendente"}
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-0 md:gap-4 px-4">
          {/* Results list */}
          <div
            className={`w-full md:w-1/2 ${showMap ? "hidden md:block" : ""}`}
          >
            {results.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-lg font-semibold text-[#222]">
                  No encontramos alojamientos con esos filtros
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleFilterChange({
                      amenities: [],
                    })
                  }
                  className="mt-2 text-sm text-[#ff385c] underline cursor-pointer"
                >
                  Restablecer filtros
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {results.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    isFavorite={isFavorite(listing.id)}
                    onToggleFavorite={toggleFavorite}
                    checkIn={criteria.checkIn}
                    checkOut={criteria.checkOut}
                  />
                ))}
              </div>
            )}

            {/* Pagination hint */}
            {results.length > 0 && (
              <div className="py-4 text-center text-xs text-[#717171]">
                1 – {Math.min(results.length, 20)} de {results.length}+ alojamientos
              </div>
            )}
          </div>

          {/* Map — desktop: derecha, móvil: debajo de la lista */}
          <div
            className={`w-full md:w-1/2 md:sticky md:top-20 ${
              !showMap ? "hidden md:block" : ""
            }`}
          >
            <MapView listings={results} />
          </div>
        </div>
      </main>
    </div>
  );
}