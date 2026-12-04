"use client";

const categories = [
  { id: "todas", label: "Todas", icon: "🏠" },
  { id: "playa", label: "Playa", icon: "🏖️" },
  { id: "boutique", label: "Boutique", icon: "✨" },
  { id: "moderno", label: "Moderno", icon: "🏙️" },
  { id: "naturaleza", label: "Naturaleza", icon: "🌲" },
  { id: "romantico", label: "Romántico", icon: "💑" },
  { id: "historico", label: "Histórico", icon: "🏛️" },
  { id: "vistas", label: "Vistas", icon: "🌅" },
] as const;

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

/** Barra horizontal de categorías con scroll (sticky). */
export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <section aria-label="Filtrar por categoría" className="sticky top-16 z-40 w-full bg-white border-b border-[#eee] overflow-x-auto scrollbar-hidden">
      <div className="flex gap-2 px-4 py-3 max-w-[1440px] mx-auto snap-x snap-mandatory">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={[
                "snap-start shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                isActive ? "bg-[#ff385c] text-white border border-[#ff385c]" : "bg-gray-100 text-[#222] border border-transparent hover:bg-gray-200",
              ].join(" ")}
            >
              <span aria-hidden="true">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}