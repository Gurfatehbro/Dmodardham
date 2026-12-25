import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Damodar Dham — Pilgrim & Heritage Stay, Nathdwara",
    short_name: "Damodar Dham",
    description:
      "Comfortable pilgrim stay in Rampura, Nathdwara (313301), just 7 minutes on foot from Shrinathji Temple and 2 km from Statue of Belief.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f1",
    theme_color: "#6b2419",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
