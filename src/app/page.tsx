import { Background } from "@/components/Background";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function HomePage() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Background />
        <div className="relative z-10 flex min-h-dvh flex-col">
          <main className="flex flex-1 flex-col">
            <Hero />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
