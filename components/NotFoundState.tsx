"use client";

import Link from "next/link";

/** Estado de "no encontrado" para la página de detalle. */
export default function NotFoundState() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center py-12 px-4">
        <h1 className="text-2xl font-bold text-[#222]">Alojamiento no encontrado</h1>
        <p className="text-[#717171] mt-2">El alojamiento que buscas no existe o ha sido eliminado.</p>
        <Link href="/" className="text-[#ff385c] underline mt-4 inline-block cursor-pointer">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}