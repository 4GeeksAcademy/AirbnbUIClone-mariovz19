"use client";

interface ResultsHeaderProps {
  loading: boolean;
  filteredCount: number;
  searchText: string;
  activeCategory: string;
}

const categories: Record<string, string> = {
  todas: "Todas", playa: "Playa", boutique: "Boutique",
  moderno: "Moderno", naturaleza: "Naturaleza", romantico: "Romántico",
  historico: "Histórico", vistas: "Vistas",
};

export default function ResultsHeader({ loading, filteredCount, searchText, activeCategory }: ResultsHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-xl md:text-2xl font-bold text-[#222]">
        {loading
          ? "Cargando alojamientos..."
          : filteredCount === 0
            ? "No se encontraron alojamientos"
            : filteredCount === 1
              ? "1 alojamiento disponible"
              : `${filteredCount} alojamientos disponibles`}
      </h1>
      {searchText.length > 0 && !loading && (
        <p className="text-sm text-[#717171] mt-1">
          Resultados para &ldquo;{searchText}&rdquo;
          {activeCategory !== "todas" && ` en ${categories[activeCategory] ?? activeCategory}`}
        </p>
      )}
    </div>
  );
}