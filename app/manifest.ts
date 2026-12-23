import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Imanify",
    short_name: "Imanify",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF3E2",
    theme_color: "#FFF3E2",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
