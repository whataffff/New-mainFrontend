import type { Metadata } from "next";
import { Roboto_Slab } from "next/font/google";

import "./root.css";
import { TopBar } from "./src/shared/header/TopBar";
import ScrollToTopButton from "./src/shared/Upbutton/ScrollToUpButton";
import { defaultMetadata, RobotoJsonLd } from "@/lib/roboto";

const robotoSlab = Roboto_Slab({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "700"],
  variable: "--font-roboto-slab",
  display: "swap",
});

export const metadata: Metadata = {
  ...defaultMetadata,
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/touch-icons/256x256.png",
    other: {
      rel: "touch-icons",
      url: "/touch-icons/256x256.png",
      sizes: "256x256",
      type: "image/png",
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${robotoSlab.variable} antialiased bg-[#111111] from-[#1e1e1e] via-[#151515] to-[#0f0f0f] min-h-screen`}
      >
        <RobotoJsonLd />
        <TopBar/>
        <ScrollToTopButton />
        {children}
      </body>
    </html>
  );
}
