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

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#141311",
          color: "#f3efe6",
          padding: "72px",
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
          <div style={{ display: "flex", fontSize: 92, lineHeight: 0.95 }}>Bartosz Wilk</div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              color: "#d7d0c4",
              fontSize: 32,
            }}
          >
            Angular · TypeScript · RxJS
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#d7d0c4",
            fontSize: 26,
          }}
        >
          <div style={{ display: "flex" }}>
            {polish ? "Inżynier programista" : "Computer science engineer"}
          </div>
          <div style={{ display: "flex" }}>Rzeszów / Kraków</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
