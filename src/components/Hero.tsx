"use client";

import Image from "next/image";
import logoImg from "../../public/logo.png";
import { BackgroundMusic } from "./BackgroundMusic";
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
      {/* Top Bar: Language, Music & Theme Switchers (fade in after opening reveal) */}
      <header className="animate-fade-rise animate-delay-4 mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-2.5">
        <LanguageSwitcher />
        <div className="flex items-center gap-2">
          <BackgroundMusic />
          <ThemeSwitcher />
        </div>
      </header>

      {/* Center Monogram + Title + Coming Soon + Description */}
      <div className="mx-auto my-auto flex w-full max-w-xl flex-col items-center py-4 text-center">
        {/* Act 1: Ceremonial Logo Bloom Reveal */}
        <div className="animate-logo-reveal relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="animate-halo-bloom pointer-events-none absolute h-44 w-44 rounded-full blur-2xl sm:h-56 sm:w-56"
            style={{
              background:
                "radial-gradient(circle, var(--color-wedding-accent-soft) 0%, transparent 70%)",
            }}
          />
          <div className="animate-float relative flex items-center justify-center">
            <Image
              src={logoImg}
              alt={content.monogramAlt}
              priority
              className="logo-glow h-auto max-h-[30vh] w-auto max-w-[58vw] object-contain sm:max-h-[34vh] sm:max-w-[270px]"
            />
          </div>
        </div>

        {/* Act 2: Couple Title with Unfurling Ornamental Gold Lines */}
        <div className="mt-5 flex w-full items-center justify-center gap-3 sm:mt-6 sm:gap-4">
          <span
            aria-hidden="true"
            className="animate-line-unfurl-left mandal-line-left h-[1.5px] w-8 shrink-0 rounded-full sm:w-14"
          />
          <div className="animate-fade-rise animate-delay-1">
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
                  locale === "mr"
                    ? "pt-3 pb-0 leading-[1.12]"
                    : "py-1 leading-snug"
                }`}
              >
                {content.displayNames}
              </span>
            </h1>
          </div>
          <span
            aria-hidden="true"
            className="animate-line-unfurl-right mandal-line-right h-[1.5px] w-8 shrink-0 rounded-full sm:w-14"
          />
        </div>

        {/* Act 3: Shimmering Coming Soon Title */}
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

        {/* Act 4: Description */}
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
