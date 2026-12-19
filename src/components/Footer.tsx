import { weddingConfig } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="animate-fade-rise animate-delay-4 px-5 py-6 text-center">
      <p className="text-xs font-medium tracking-[0.22em] text-muted uppercase">
        <span className="text-accent">{weddingConfig.hashtag}</span>
      </p>
    </footer>
  );
}
