import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Bartosz Wilk, Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const polish = locale === "pl";
  const photo = await readFile(join(process.cwd(), "public/bartosz-wilk.jpg"));
  const portrait = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#141311",
          color: "#f3efe6",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px",
          }}
        >
          <div
            style={{
              display: "flex",
              color: "#e38a5d",
              fontSize: 22,
              letterSpacing: 4,
            }}
          >
            FRONTEND DEVELOPER
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 78, lineHeight: 0.95 }}>Bartosz Wilk</div>
            <div
              style={{
                display: "flex",
                marginTop: 24,
                color: "#d7d0c4",
                fontSize: 28,
              }}
            >
              {polish ? "7+ lat doświadczenia" : "7+ years of experience"}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 12,
                color: "#d7d0c4",
                fontSize: 28,
              }}
            >
              Angular · TypeScript · AI
            </div>
          </div>
          <div style={{ display: "flex", color: "#d7d0c4", fontSize: 24 }}>
            {polish ? "Rzeszów / Kraków · B2, swobodna komunikacja w pracy" : "Rzeszów / Kraków · B2, comfortable at work"}
          </div>
        </div>
        {/* next/og renders this markup on the server; next/image cannot be used here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portrait}
          alt=""
          width={460}
          height={630}
          style={{ objectFit: "cover", objectPosition: "center top", width: 460, height: 630 }}
        />
      </div>
    ),
    { ...size },
  );
}
