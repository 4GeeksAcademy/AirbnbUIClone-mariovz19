"use client";

interface FavoriteButtonProps {
  listingId: string;
  isFavorite: boolean;
  onToggle: (id: string) => void;
}

export default function FavoriteButton({
  listingId,
  isFavorite,
  onToggle,
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle(listingId);
      }}
      aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
      className="flex items-center justify-center w-8 h-8 rounded-full bg-white/80 hover:bg-white transition-shadow cursor-pointer"
    >
      {isFavorite ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="#ff385c"
          aria-hidden="true"
        >
          <path d="M12 21.35C11 18.5 12 18.5 13 18.5 12 21.35C11 18.5 12 18.5 13 18.5 12 21.35C11 18.5 12 18.5 13 18.5 12 21.35" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M12 21.35C11 18.5 12 18.5 13 18.5 12 21.35C11 18.5 12 18.5 13 18.5 12 21.35C11 18.5 12 18.5 13 18.5 12 21.35" />
        </svg>
      )}
    </button>
  );
}