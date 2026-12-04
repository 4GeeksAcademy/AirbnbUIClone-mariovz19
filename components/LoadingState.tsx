"use client";

/** Estado de carga para la página de detalle. */
export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-24" role="status">
      <div className="spinner" aria-label="Cargando" />
      <p className="mt-4 text-sm text-[#717171]">Cargando alojamiento...</p>
    </div>
  );
}