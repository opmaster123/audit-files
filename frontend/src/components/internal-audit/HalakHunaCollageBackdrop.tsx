// frontend/src/components/internal-audit/HalakHunaCollageBackdrop.tsx
// =========================================================================
// خلفية الكولاج البصري الفوتوغرافي المستوحاة من منصة «حلك هنا 2»
// تُعرض بهدوء خلف بطاقات بوابة الاستشارات وصفحة «ما التحدي الذي يواجه منشأتك؟»
// =========================================================================

import React from "react";

const COLLAGE_TILES = [
  {
    src: "/images/consulting/srv-03-family-business.webp",
    alt: ""
  },
  {
    src: "/images/consulting/srv-06-internal-audit.webp",
    alt: ""
  },
  {
    src: "/images/consulting/srv-11-cybersecurity.webp",
    alt: ""
  },
  {
    src: "/images/sectors/restaurants.webp",
    alt: ""
  },
  {
    src: "/images/consulting/srv-08-compliance-regulatory.webp",
    alt: ""
  },
  {
    src: "/images/customer-service/customer-service-hero.webp",
    alt: ""
  }
];

export default function HalakHunaCollageBackdrop() {
  return (
    <div
      id="halak-huna-collage-backdrop"
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-0 top-0 h-[860px] sm:h-[940px] overflow-hidden z-0"
    >
      {/* Layer 1: Full-bleed photographic mosaic (2x2 mobile / 3x2 desktop) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 grid-rows-2 w-full h-full">
        {COLLAGE_TILES.map((tile, idx) => (
          <div key={tile.src} className="relative overflow-hidden border border-white/10">
            <img
              src={tile.src}
              alt={tile.alt}
              loading="eager"
              decoding="async"
              className={`w-full h-full object-cover saturate-[0.68] contrast-[0.96] brightness-[0.84] scale-[1.02] ${
                idx >= 4 ? "hidden sm:block" : ""
              }`}
            />
          </div>
        ))}
      </div>

      {/* Layer 2: Cool petrol-slate atmospheric veil fading seamlessly into page mist */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11, 34, 57, 0.28) 0%, rgba(15, 52, 84, 0.20) 26%, rgba(226, 238, 246, 0.44) 58%, rgba(238, 244, 248, 0.92) 88%, #eef4f8 100%)"
        }}
      />

      {/* Layer 3: Subtle edge-to-center contrast vignette so foreground cards pop cleanly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.20) 0%, rgba(11,34,57,0.16) 100%)"
        }}
      />
    </div>
  );
}
