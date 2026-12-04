"use client";

import Link from "next/link";

interface HomeHeaderProps {
  searchText: string;
  onSearchInput: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/** Navbar principal de la página de inicio con buscador. */
export default function HomeHeader({ searchText, onSearchInput }: HomeHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#dddddd]">
      <div className="mx-auto flex items-center justify-between px-4 h-16 max-w-[1440px]">
        <Link href="/" className="flex items-center gap-1 text-[#ff385c] font-semibold text-lg no-underline shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#ff385c" aria-label="Airbnb">
            <path d="M13.5 21c0-10 10 10 2-8 17 18 10 6-6 12 20 4-4 16 18 8-8 14 22 2-2 18 20 6-6 20 24 0 0 24 22 2-2 22 24 0 0" />
          </svg>
          <span className="text-xl font-bold tracking-tight">airbnb</span>
        </Link>

        <div className="hidden md:flex flex-1 justify-center px-4">
          <div className="relative w-full max-w-[480px]">
            <label htmlFor="search-navbar" className="sr-only">Buscar alojamientos</label>
            <input id="search-navbar" type="search" placeholder="Buscar alojamientos..." value={searchText} onChange={onSearchInput}
              className="w-full h-10 pl-10 pr-4 rounded-full border border-[#dddddd] bg-gray-50 text-sm text-[#222] outline-none focus:border-[#ff385c] focus:ring-1 focus:ring-[#ff385c] transition-colors" />
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="2"
              className="absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">
              <circle cx="10" cy="10" r="8" /><line x1="4" y1="4" x2="18" y2="4" />
            </svg>
          </div>
        </div>

        <nav className="flex items-center gap-3" aria-label="Navegación de usuario">
          <Link href="/catalog" className="text-sm text-[#222] no-underline hover:underline whitespace-nowrap">Anfitrión</Link>
          <button type="button" aria-label="Idioma y moneda" className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="6" /><line x1="6" y1="6" x2="18" y2="6" /><line x1="6" y1="18" x2="18" y2="18" />
            </svg>
          </button>
          <button type="button" aria-label="Perfil" className="w-8 h-8 flex items-center justify-center rounded-full border border-[#dddddd] hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="8" r="4" /><ellipse cx="12" cy="18" rx="6" ry="4" />
            </svg>
          </button>
          <button type="button" aria-label="Menú" className="flex md:hidden w-8 h-8 items-center justify-center hover:bg-gray-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" aria-hidden="true">
              <line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
        </nav>
      </div>
      <div className="flex md:hidden px-4 py-2">
        <div className="relative w-full">
          <label htmlFor="search-navbar-mobile" className="sr-only">Buscar alojamientos</label>
          <input id="search-navbar-mobile" type="search" placeholder="Buscar alojamientos..." value={searchText} onChange={onSearchInput}
            className="w-full h-10 pl-10 pr-4 rounded-full border border-[#dddddd] bg-gray-50 text-sm text-[#222] outline-none focus:border-[#ff385c] transition-colors" />
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="2"
            className="absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">
            <circle cx="10" cy="10" r="8" /><line x1="4" y1="4" x2="18" y2="4" />
          </svg>
        </div>
      </div>
    </header>
  );
}