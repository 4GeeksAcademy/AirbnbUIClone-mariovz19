"use client";

interface GuestSelectorProps {
  guests: number;
  onChange: (guests: number) => void;
  maxGuests?: number;
}

export default function GuestSelector({
  guests,
  onChange,
  maxGuests = 16,
}: GuestSelectorProps) {
  const decrement = () => {
    if (guests > 1) onChange(guests - 1);
  };

  const increment = () => {
    if (guests < maxGuests) onChange(guests + 1);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs text-[#717171]">Huéspedes</label>
      <div className="flex items-center gap-3 px-3 py-2 border border-[#ddd] rounded-[8px]">
        <button
          type="button"
          onClick={decrement}
          disabled={guests <= 1}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-[#ddd] text-sm disabled:opacity-30"
          aria-label="Quitar huésped"
        >
          −
        </button>
        <span className="font-semibold text-sm">{guests}</span>
        <button
          type="button"
          onClick={increment}
          disabled={guests >= maxGuests}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-[#ddd] text-sm disabled:opacity-30"
          aria-label="Agregar huésped"
        >
          +
        </button>
      </div>
    </div>
  );
}