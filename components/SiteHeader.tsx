"use client";

import Link from "next/link";
import SearchBar from "./SearchBar";
import UserNav from "./UserNav";
import { SearchCriteria } from "@/types/listing";

interface SiteHeaderProps {
  variant?: "expanded" | "compact";
  searchCriteria?: SearchCriteria;
  onSearch?: (criteria: SearchCriteria) => void;
}

export default function SiteHeader({
  variant = "compact",
  searchCriteria = { destination: "", guests: 1 },
  onSearch,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#dddddd] transition-shadow duration-200">
      <div className="mx-auto flex items-center justify-between px-4 h-16 md:h-20 max-w-[1440px]">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-1 text-[#ff385c] font-semibold text-lg no-underline"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="#ff385c"
            aria-label="Airbnb"
          >
            <path d="M12 21.35C11 18.5 12 18.5 13 18.5 12 21.35C11 18.5 12 18.5 13 18.5 12 21.35" />
          </svg>
          <span className="text-xl font-bold tracking-tight">airbnb</span>
        </Link>

        {/* Search bar */}
        <div className="flex-1 hidden md:flex justify-center">
          <SearchBar
            variant={variant === "expanded" ? "expanded" : "compact"}
            criteria={searchCriteria}
            onSearch={onSearch}
          />
        </div>

        <UserNav />
      </div>
      {/* Mobile search bar */}
      <div className="flex md:hidden px-4 py-2">
        <SearchBar
          variant="compact"
          criteria={searchCriteria}
          onSearch={onSearch}
        />
      </div>
    </header>
  );
}