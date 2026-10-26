import localFont from "next/font/local";

export const sfPro = localFont({
  src: [
    { path: "./sf-pro-regular.woff2", weight: "400", style: "normal" },
    { path: "./sf-pro-medium.woff2", weight: "500", style: "normal" },
    { path: "./sf-pro-bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
