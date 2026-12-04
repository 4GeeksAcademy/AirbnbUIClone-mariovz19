"use client";

interface DateRangePickerProps {
  checkIn?: string;
  checkOut?: string;
  onChange: (checkIn?: string, checkOut?: string) => void;
}

export default function DateRangePicker({
  checkIn,
  checkOut,
  onChange,
}: DateRangePickerProps) {
  const handleChange = (field: "checkIn" | "checkOut", value: string) => {
    if (field === "checkIn") {
      onChange(value || undefined, checkOut);
    } else {
      onChange(checkIn, value || undefined);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs text-[#717171]">Seleccioná las fechas</label>
      <div className="flex gap-2 items-center">
        <input
          type="date"
          value={checkIn || ""}
          onChange={(e) => handleChange("checkIn", e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-[#ddd] rounded-[8px] bg-white"
          aria-label="Fecha de entrada"
          min={new Date().toISOString().split("T")[0]}
        />
        <span className="text-[#717171] text-sm">→</span>
        <input
          type="date"
          value={checkOut || ""}
          onChange={(e) => handleChange("checkOut", e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-[#ddd] rounded-[8px] bg-white"
          aria-label="Fecha de salida"
          min={checkIn || new Date().toISOString().split("T")[0]}
        />
      </div>
    </div>
  );
}