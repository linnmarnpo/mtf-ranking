import { Calendar } from "lucide-react";
import rankingBackground from "../../assets/b1 2k-63i3ArA1.avif"
import mtfBanner from "../../assets/mtf-banner-3-DVm08uD1.webp"

interface RankingHeroProps {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    lastUpdated?: string;
    imageUrl?: string;
}

export const RankingHero = ({
    eyebrow = "MTF JUNIOR TENNIS",
    title = "Player Rankings",
    subtitle = "Official MTF Tennis Player Rankings",
    lastUpdated = "21 December 2026",
    imageUrl = rankingBackground,
}: RankingHeroProps) => {
  return (
    <section className="relative w-full overflow-hidden bg-[#163344] text-white min-h-65 flex items-center">
      {/* Background Image (right side) */}
      <div
        className="absolute inset-0 bg-no-repeat bg-size-[100%_100%] bg-right opacity-85"
        style={{ backgroundImage: `url(${imageUrl})` }}
        aria-hidden="true"
      />

      {/* Teal / Dark Slate Gradient Overlay */}
      <div
        className="absolute inset-0 bg-linear-to-r from-[#163344] via-[#163344]/90 to-[#163344]/15"
        aria-hidden="true"
      />

      {/* MTF player banner overlay */}
      <img
        src={mtfBanner}
        alt="Junior tennis player"
        className="pointer-events-none absolute top-0 right-[10%] md:right-[15%] lg:right-[20%] z-1 h-[150%] max-w-[48%] object-contain object-top opacity-90"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-200/90">
              {eyebrow}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-slate-200/90 mb-5">
            {subtitle}
          </p>

          {/* Last Updated Badge */}
          <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3.5 py-2 text-xs md:text-sm text-slate-100 backdrop-blur-xs">
            <Calendar size={14} className="text-slate-200 shrink-0" />
            <span>Last updated {lastUpdated}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
