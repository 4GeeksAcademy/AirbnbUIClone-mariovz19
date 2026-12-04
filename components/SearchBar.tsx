"use client";

import { SearchCriteria } from "@/types/listing";
import CompactSearchBar from "./CompactSearchBar";
import ExpandedSearchBar from "./ExpandedSearchBar";

interface SearchBarProps {
  variant: "expanded" | "compact";
  criteria: SearchCriteria;
  onSearch?: (criteria: SearchCriteria) => void;
}

export default function SearchBar({ variant, criteria, onSearch }: SearchBarProps) {
  if (variant === "compact") {
    return <CompactSearchBar criteria={criteria} onSubmit={onSearch} />;
  }
  return <ExpandedSearchBar criteria={criteria} onSubmit={onSearch} />;
}