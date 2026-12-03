import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "José Zapata — Full stack junior",
    short_name: "José Zapata",
    description:
      "Portafolio de José Zapata, desarrollador full stack junior.",
    start_url: "/es",
    display: "standalone",
    background_color: "#f6f6f2",
    theme_color: "#f6f6f2",
    lang: "es",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}