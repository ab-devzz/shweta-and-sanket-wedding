import { weddingConfig } from "@/config/wedding";
import { createSocialImage } from "@/lib/social-image";

export const alt = `${weddingConfig.couple.displayNames} — ${weddingConfig.copy.comingSoonTitle}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage();
}
