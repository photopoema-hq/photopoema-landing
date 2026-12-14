export default function manifest() {
  return {
    name: "photopoema",
    short_name: "photopoema",
    description: "Hay recuerdos que merecen un poema.",
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#F4F0E6",
    lang: "es-MX",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
