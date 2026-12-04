import { SearchCriteria, FilterState, Listing } from "@/types/listing";

export function parseSearchCriteria(params: URLSearchParams): SearchCriteria {
  return {
    destination: params.get("destination") || "",
    checkIn: params.get("checkIn") || undefined,
    checkOut: params.get("checkOut") || undefined,
    guests: Math.max(1, parseInt(params.get("guests") || "1", 10)),
  };
}

export function parseFilterState(params: URLSearchParams): FilterState {
  const amenities = params.get("amenities");
  return {
    minPrice: params.get("minPrice") ? parseInt(params.get("minPrice")!, 10) : undefined,
    maxPrice: params.get("maxPrice") ? parseInt(params.get("maxPrice")!, 10) : undefined,
    amenities: amenities ? amenities.split(",").filter(Boolean) : [],
  };
}

export function buildSearchUrl(criteria: SearchCriteria, filters?: FilterState): string {
  const params = new URLSearchParams();
  if (criteria.destination) params.set("destination", criteria.destination);
  if (criteria.checkIn) params.set("checkIn", criteria.checkIn);
  if (criteria.checkOut) params.set("checkOut", criteria.checkOut);
  if (criteria.guests > 1) params.set("guests", String(criteria.guests));
  if (filters) {
    if (filters.minPrice) params.set("minPrice", String(filters.minPrice));
    if (filters.maxPrice) params.set("maxPrice", String(filters.maxPrice));
    if (filters.amenities.length) params.set("amenities", filters.amenities.join(","));
  }
  const qs = params.toString();
  return qs ? `/catalog?${qs}` : "/catalog";
}

export function filterListings(listings: Listing[], criteria: SearchCriteria, filters?: FilterState): Listing[] {
  let results = [...listings];

  if (criteria.destination) {
    const dest = criteria.destination.toLowerCase();
    results = results.filter(
      (l) =>
        l.destination.toLowerCase().includes(dest) ||
        l.city.toLowerCase().includes(dest) ||
        l.country.toLowerCase().includes(dest)
    );
  }

  if (filters) {
    if (filters.minPrice) results = results.filter((l) => l.pricePerNight >= filters.minPrice!);
    if (filters.maxPrice) results = results.filter((l) => l.pricePerNight <= filters.maxPrice!);
    if (filters.amenities.length) {
      const amenityIds = new Set(filters.amenities);
      results = results.filter((l) => l.amenities.some((a) => amenityIds.has(a.id)));
    }
  }

  if (criteria.guests > 1) {
    results = results.filter((l) => l.maxGuests >= criteria.guests);
  }

  return results;
}