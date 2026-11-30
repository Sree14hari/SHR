import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sreehari R (SHR)",
    short_name: "SHR",
    description:
      "Personal portfolio of Sreehari R (SHR) — AI researcher and software developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcfcfc",
    theme_color: "#111111",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
