import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Coach Canada Tours — Private Charter Bus Rental Canada",
    short_name: "Coach Canada",
    description:
      "Private charter bus, luxury motorcoach, minibus & executive Sprinter rentals across Canada. A subsidiary of Canada Tours Coach LTD.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1f33",
    theme_color: "#c8102e",
    icons: [
      {
        src: "/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
