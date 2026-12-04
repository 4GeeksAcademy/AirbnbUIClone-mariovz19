"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { listings as allListings } from "@/data/listings";
import { formatPrice } from "@/lib/pricing";
import { Listing } from "@/types/listing";
import HomeHeader from "@/components/HomeHeader";
import CategoryFilter from "@/components/CategoryFilter";
import ResultsHeader from "@/components/ResultsHeader";
import ListingCard from "@/components/ListingCard";
import HomeFooter from "@/components/HomeFooter";

/* Mapa: categoría → IDs de listings */
const categoryToListings: Record<string, string[]> = {
  todas: ["1", "2", "3", "4", "5", "6"],
  playa: ["3"],
  boutique: ["1"],
  moderno: ["2", "5"],
  naturaleza: ["3", "4"],
  romantico: ["1", "4", "5"],
  historico: ["6"],
  vistas: ["1", "2", "5"],
};

function filterListings(listings: Listing[], searchText: string, categoryId: string): Listing[] {
  const normalizedSearch = searchText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const catIds = categoryToListings[categoryId] ?? categoryToListings["todas"]!;

  return listings.filter((l) => {
    if (!catIds.includes(l.id)) return false;
    if (normalizedSearch.length === 0) return true;
    const haystack = `${l.title} ${l.location} ${l.destination} ${l.tags.join(" ")}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return haystack.includes(normalizedSearch);
  });
}

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [displayedListings, setDisplayedListings] = useState<Listing[]>([]);
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("todas");

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setDisplayedListings(allListings);
      setLoading(false);
    }, 1_000);
    return () => clearTimeout(timer);
  }, []);

  const filtered = filterListings(displayedListings, searchText, activeCategory);

  const handleSearchInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  }, []);

  const handleCategoryClick = useCallback((id: string) => {
    setActiveCategory(id);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <HomeHeader searchText={searchText} onSearchInput={handleSearchInput} />
      <CategoryFilter activeCategory={activeCategory} onCategoryChange={handleCategoryClick} />

      <main className="max-w-[1440px] mx-auto px-4 pt-6">
        <ResultsHeader loading={loading} filteredCount={filtered.length} searchText={searchText} activeCategory={activeCategory} />

        {loading && (
          <div className="flex flex-col items-center justify-center py-16" role="status">
            <div className="spinner" aria-label="Cargando" />
            <p className="mt-4 text-sm text-[#717171]">Cargando alojamientos...</p>
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                isFavorite={false}
                onToggleFavorite={() => {}}
              />
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-lg text-[#717171]">No hay alojamientos que coincidan con tu búsqueda.</p>
            <button type="button" onClick={() => { setSearchText(""); setActiveCategory("todas"); }}
              className="mt-4 text-sm text-[#ff385c] underline cursor-pointer bg-transparent border-none">
              Limpiar filtros
            </button>
          </div>
        )}
      </main>

      <HomeFooter />
    </div>
  );
}