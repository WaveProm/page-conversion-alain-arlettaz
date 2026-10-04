import localFont from "next/font/local";

export const sfProRounded = localFont({
  src: [
    { path: "./sf-pro-rounded-regular.woff2", weight: "400", style: "normal" },
    { path: "./sf-pro-rounded-medium.woff2", weight: "500", style: "normal" },
    { path: "./sf-pro-rounded-bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  fallback: ["ui-rounded", "system-ui", "sans-serif"],
});
