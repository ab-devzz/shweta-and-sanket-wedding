"use client";

import { ParticleCanvas } from "./ParticleCanvas";
import { useTheme } from "./ThemeProvider";

export function Background() {
  const { theme } = useTheme();

  return (
    <div
      aria-hidden="true"
      className="bg-mesh pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Interactive Floating Particles Canvas */}
      <ParticleCanvas theme={theme} />

      {/* Decorative ambient background radial lights (matched from kurlyacha-shree) */}
      <div className="pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-rose-600/15 blur-[80px] sm:h-[420px] sm:w-[420px] sm:blur-[100px] md:h-[500px] md:w-[500px]" />
      <div className="pointer-events-none absolute h-[180px] w-[180px] rounded-full bg-amber-500/10 blur-[60px] sm:h-[280px] sm:w-[280px] sm:blur-[80px] md:h-[320px] md:w-[320px]" />
    </div>
  );
}
