export function calculateStayPrice(
  pricePerNight: number,
  checkIn?: string,
  checkOut?: string
): { nightlyRate: number; nights: number; total: number } {
  const nightlyRate = pricePerNight;

  if (!checkIn || !checkOut) {
    return { nightlyRate, nights: 1, total: nightlyRate };
  }

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffTime = end.getTime() - start.getTime();
  const nights = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)));

  return {
    nightlyRate,
    nights,
    total: nightlyRate * nights,
  };
}

export function formatPrice(cents: number, currency: string = "USD"): string {
  try {
    return new Intl.NumberFormat("es", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
    }).format(cents);
  } catch {
    return `$${cents}`;
  }
}

export function isValidDateRange(checkIn?: string, checkOut?: string): boolean {
  if (!checkIn || !checkOut) return true;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return start >= today && end > start;
}