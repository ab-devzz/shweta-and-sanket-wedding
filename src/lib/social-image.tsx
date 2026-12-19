import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getDisplayDate, weddingConfig } from "@/config/wedding";

export const SOCIAL_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

const logoPromise = readFile(join(process.cwd(), "public/logo.png")).then(
  (buf) => `data:image/png;base64,${buf.toString("base64")}`
);

export async function createSocialImage() {
  const displayDate = getDisplayDate();
  const logoSrc = await logoPromise;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#090206",
          backgroundImage:
            "radial-gradient(circle at 50% 38%, rgba(225, 29, 100, 0.28) 0%, transparent 60%), radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.16) 0%, transparent 50%)",
          color: "#ffffff",
          padding: "48px",
          position: "relative",
        }}
      >
        {/* Outer decorative border */}
        <div
          style={{
            position: "absolute",
            top: "24px",
            left: "24px",
            right: "24px",
            bottom: "24px",
            border: "1px solid rgba(253, 230, 138, 0.3)",
            display: "flex",
          }}
        />

        {/* Monogram Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt={weddingConfig.couple.displayNames}
          width={134}
          height={170}
          style={{
            objectFit: "contain",
            marginBottom: "18px",
          }}
        />

        {/* Eyebrow */}
        <div
          style={{
            fontSize: "18px",
            letterSpacing: "8px",
            textTransform: "uppercase",
            color: "#fde68a",
            marginBottom: "14px",
            display: "flex",
          }}
        >
          {weddingConfig.copy.comingSoonTitle}
        </div>

        {/* Couple names */}
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "76px",
            fontWeight: 400,
            lineHeight: 1.05,
            color: "#ffffff",
            textAlign: "center",
            display: "flex",
          }}
        >
          {weddingConfig.couple.displayNames}
        </div>

        {/* Timing & City */}
        <div
          style={{
            fontSize: "24px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "rgba(254, 205, 211, 0.8)",
            marginTop: "20px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span>{displayDate}</span>
          {weddingConfig.city ? (
            <span style={{ margin: "0 14px", color: "#fde68a" }}>&middot;</span>
          ) : null}
          {weddingConfig.city ? <span>{weddingConfig.city}</span> : null}
        </div>

        {/* Hashtag */}
        <div
          style={{
            position: "absolute",
            bottom: "42px",
            fontSize: "18px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "#fde68a",
            display: "flex",
          }}
        >
          {weddingConfig.hashtag}
        </div>
      </div>
    ),
    {
      ...SOCIAL_IMAGE_SIZE,
    }
  );
}
