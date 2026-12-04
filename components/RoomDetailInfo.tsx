"use client";

import { Listing } from "@/types/listing";
import AmenitiesList from "./AmenitiesList";
import ReviewSection from "./ReviewSection";

interface RoomDetailInfoProps {
  listing: Listing;
}

/** Columna izquierda: info del anfitrión, descripción, amenities, reseñas, reglas. */
export default function RoomDetailInfo({ listing }: RoomDetailInfoProps) {
  return (
    <>
      <section className="py-4 border-t border-[#ddd]" aria-label="Información del anfitrión">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-br from-[#e8e0d8] to-[#d4ccc0] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="8" r="6" /><ellipse cx="12" cy="20" rx="8" ry="6" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-base text-[#222]">Anfitrión: {listing.host.name}</p>
            <div className="flex flex-wrap gap-x-2 text-xs text-[#717171] mt-0.5">
              {listing.host.isSuperhost && (
                <span className="flex items-center gap-1 text-[#008a05]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#008a05" aria-hidden="true">
                    <polygon points="12,4 6,10 18,10 12,16" />
                  </svg>
                  Superhost
                </span>
              )}
              <span>{listing.host.yearsHosting} año{listing.host.yearsHosting !== 1 ? "s" : ""} siendo anfitrión</span>
              <span>· {listing.host.totalReviews} reseña{listing.host.totalReviews !== 1 ? "s" : ""}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-4">
        <h2 className="text-lg font-semibold mb-2 text-[#222]">Acerca de este espacio</h2>
        <div className="text-sm text-[#222] leading-relaxed">{listing.description}</div>
      </section>

      <AmenitiesList amenities={listing.amenities} />

      <ReviewSection rating={listing.rating} reviewCount={listing.reviewCount} reviews={listing.reviews} />

      <section className="py-4">
        <h2 className="text-lg font-semibold mb-4 text-[#222]">Cosas que debes saber</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <h4 className="font-semibold mb-1 text-[#222]">Reglas de la casa</h4>
            <ul className="list-disc pl-4 space-y-0.5">
              {listing.houseRules.map((rule) => <li key={rule} className="text-[#717171]">{rule}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-[#222]">Seguridad</h4>
            <ul className="list-disc pl-4 space-y-0.5">
              {listing.safetyItems.map((item) => <li key={item} className="text-[#717171]">{item}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-1 text-[#222]">Cancelación</h4>
            <p className="text-[#717171] capitalize">{listing.cancellationPolicy}</p>
          </div>
        </div>
      </section>
    </>
  );
}