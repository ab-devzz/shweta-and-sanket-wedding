"use client";

import Image from "next/image";
import logoImg from "../../public/logo.png";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Hero() {
  const { locale, content } = useLanguage();

  return (
    <section
      aria-labelledby="couple-heading"
      className="relative z-10 flex flex-1 flex-col items-center justify-between px-4 pt-4 pb-6 sm:px-6 sm:py-6"
    >
      {/* Top Bar: Language & Theme Switchers */}
      <header className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-2.5">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </header>

      {/* Center Monogram + Title + Coming Soon + Description */}
      <div className="mx-auto my-auto flex w-full max-w-xl flex-col items-center py-4 text-center">
        <div className="animate-fade-rise">
          <div className="animate-float flex items-center justify-center">
            <Image
              src={logoImg}
              alt={content.monogramAlt}
              priority
              className="logo-glow h-auto max-h-[30vh] w-auto max-w-[58vw] object-contain sm:max-h-[34vh] sm:max-w-[270px]"
            />
          </div>
        </div>

        {/* Couple Title with ornamental flanking gold lines */}
        <div className="animate-fade-rise animate-delay-1 mt-5 flex w-full items-center justify-center gap-3 sm:mt-6 sm:gap-4">
          <span
            aria-hidden="true"
            className="mandal-line-left h-[1.5px] w-8 shrink-0 rounded-full sm:w-14"
          />
          <h1
            id="couple-heading"
            className={`font-serif font-bold ${
              locale === "mr"
                ? "text-4xl tracking-normal sm:text-5xl"
                : "text-3xl tracking-wide sm:text-4xl"
            }`}
          >
            <span
              className={`shimmer-text ${
                locale === "mr" ? "pt-3 pb-0 leading-[1.12]" : "py-1 leading-snug"
              }`}
            >
              {content.displayNames}
            </span>
          </h1>
          <span
            aria-hidden="true"
            className="mandal-line-right h-[1.5px] w-8 shrink-0 rounded-full sm:w-14"
          />
        </div>

        {/* Shimmering Coming Soon Title (replicated from kurlyacha-shree) */}
        <div
          className={`animate-fade-rise animate-delay-2 ${
            locale === "mr" ? "mt-0.5 sm:mt-1" : "mt-2 sm:mt-3"
          }`}
        >
          <p
            className={`shimmer-text font-sans font-extrabold ${
              locale === "mr"
                ? "pt-2 pb-0.5 text-4xl leading-[1.15] tracking-normal sm:text-6xl"
                : "py-1 text-3xl leading-none tracking-wider uppercase sm:text-5xl"
            }`}
          >
            {content.copy.comingSoonTitle}
          </p>
        </div>

        {/* Description */}
        <p
          className={`animate-fade-rise animate-delay-3 max-w-md px-2 leading-relaxed text-muted ${
            locale === "mr"
              ? "mt-1.5 text-lg sm:mt-2 sm:text-xl"
              : "mt-2.5 text-sm sm:text-base"
          }`}
        >
          {content.copy.subheadline}
        </p>
      </div>

      {/* Bottom spacer for vertical balance with footer */}
      <div aria-hidden="true" className="h-1" />
    </section>
  );
}
