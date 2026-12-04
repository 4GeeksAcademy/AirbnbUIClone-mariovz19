"use client";

import Link from "next/link";

/** Navegación de usuario (iconos) en el header. */
export default function UserNav() {
  return (
    <nav className="flex items-center gap-3" aria-label="Navegación de usuario">
      <Link href="/" className="text-sm text-[#222] no-underline hover:underline">
        Anfitrión
      </Link>
      <button type="button" aria-label="Idioma y moneda" className="w-8 h-8 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
        </svg>
      </button>
      <button type="button" aria-label="Perfil" className="w-8 h-8 flex items-center justify-center rounded-full border border-[#dddddd]">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <ellipse cx="12" cy="18" rx="6" ry="4" />
        </svg>
      </button>
      <button type="button" aria-label="Menú" className="flex md:hidden w-8 h-8 items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </button>
    </nav>
  );
}