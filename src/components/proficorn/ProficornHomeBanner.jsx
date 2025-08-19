import React from "react";
import ProficornBannerLogo from "assets/images/ProficornBannerLogo.png";
const sizeMap = {
  sm: {
    container: "h-12",
    text: "text-xs",
    gap: "gap-2",
    pad: "px-3",
  },
  md: {
    container: "h-14",
    text: "text-sm",
    gap: "gap-3",
    pad: "px-4",
  },
  lg: {
    container: "h-16",
    text: "text-base",
    gap: "gap-4",
    pad: "px-6",
  },
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function ProficornHomeBanner({
  logoSrc=ProficornBannerLogo,
  logoAlt = "Event logo",
  messagePrefix = "Your much awaited event,",
  highlight = "PROFICORN 2025",
  messageSuffix = "is here",
  ctaLabel = "View My Ticket",
  ctaHref,
  onCtaClick,
  size = "md",
  gradientFrom = "from-[#0F6B3C]",
  gradientTo = "to-[#0B4D32]",
  rounded = "",
  className,
  sparkles = true,
}) {
  const s = sizeMap[size] || sizeMap.md;

  const Message = (
    <p className={cn("flex items-center whitespace-nowrap", s.text)}>
      {sparkles && <span aria-hidden>✨&nbsp;</span>}
      <span className="opacity-90">{messagePrefix}</span>
      {logoSrc && (
        <img
          src={logoSrc}
          alt={logoAlt}
          className="mx-2 inline-block h-5 w-5 rounded-full  ring-1 ring-white/30 bg-white object-contain"
          loading="lazy"
        />
      )}
      <strong className="font-semibold">{highlight}</strong>
      <span className="opacity-90">&nbsp;{messageSuffix}</span>
      {sparkles && <span aria-hidden>&nbsp;✨</span>}
    </p>
  );

  const Divider = (
    <span className="hidden sm:block mx-4 h-[18px] w-[1px] bg-[#F5F5F5]/50" aria-hidden />
  );

  const CTA = ctaHref ? (
    <a
      href={ctaHref}
      className={cn(
        "underline underline-offset-[3px] decoration-1 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
        s.text
      )}
    >
      {ctaLabel}
    </a>
  ) : (
    <button
      type="button"
      onClick={onCtaClick}
      className={cn(
        "underline underline-offset-[3px] decoration-1 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
        s.text
      )}
    >
      {ctaLabel}
    </button>
  );

  return (
    <section
      role="region"
      aria-label="Event announcement"
      className={cn("w-full text-white", className)}
    >
      <div
        className={cn(
          "w-full",
          s.container,
          s.pad,
          "flex items-center justify-center",
          "bg-gradient-to-r",
          gradientFrom,
          gradientTo,
          rounded
        )}
      >
        <div
          className={cn(
            "max-w-screen-2xl w-full flex items-center justify-center",
            s.gap
          )}
        >
          <div className="min-w-0 flex-1 justify-items-center overflow-hidden ">
            <div className="flex items-center justify-center sm:justify-start">
              <div className="truncate">{Message}</div>
              {Divider}
              <div className="shrink-0">{CTA}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}