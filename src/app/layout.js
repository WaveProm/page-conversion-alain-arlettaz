// import { Geist, Geist_Mono } from "next/font/google";
// import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata = {
  title: "Cours Alain Arlettaz",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      {/* <GoogleTagManager gtmId="GTM-WNF3F6KP" /> */}
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
