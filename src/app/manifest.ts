import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Revati Art and Crafts",
    short_name: "Revati",
    description: "Handmade fur wool rangoli for your home",
    start_url: "/",
    display: "standalone",
    background_color: "#fdf8ee",
    theme_color: "#6a1825",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
