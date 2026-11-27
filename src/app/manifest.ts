import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bartosz Wilk — Frontend Developer",
    short_name: "Bartosz Wilk",
    description:
      "Frontend developer z ponad 7-letnim doświadczeniem. Angular, TypeScript i RxJS.",
    start_url: "/pl",
    scope: "/",
    display: "standalone",
    background_color: "#141311",
    theme_color: "#141311",
    lang: "pl",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
