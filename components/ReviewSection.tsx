"use client";

import { Review } from "@/types/listing";

interface ReviewSectionProps {
  rating: number;
  reviewCount: number;
  reviews: Review[];
}

export default function ReviewSection({ rating, reviewCount, reviews }: ReviewSectionProps) {
  return (
    <section className="py-4">
      <h2 className="text-lg font-semibold mb-4 text-[#222]">
        <span className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#ff385c" aria-hidden="true">
            <polygon points="12,2 14.5,9 17,16 19.5,23" />
          </svg>
          {rating.toFixed(2)}
        </span>
        <span className="text-sm text-[#717171] font-normal">· {reviewCount} reseña{reviewCount !== 1 ? "s" : ""}</span>
      </h2>
      <div className="flex flex-col gap-4">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-[#ddd] pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-[#e8e0d8] to-[#d4ccc0]" />
              <div>
                <p className="font-semibold text-sm text-[#222]">{review.userName}</p>
                <p className="text-xs text-[#717171]">{review.date}</p>
              </div>
            </div>
            <p className="text-sm mt-1 text-[#222] leading-relaxed">{review.text}</p>
          </div>
        ))}
      </div>
      <button type="button" className="mt-3 text-sm font-semibold text-[#222] underline cursor-pointer">
        Mostrar más reseñas
      </button>
    </section>
  );
}