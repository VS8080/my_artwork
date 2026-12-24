import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import NavLayout from "./navBar";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Personal Gallery",
    description: "My personal art gallery",
    keywords:["art pieces, art, digital art, oil pastels, digital, artworks, artwork, skecthbook"],
    openGraph: {
        title: "Personal Gallery",
        description: "My personal art gallery",
        siteName: "PersonalGallery.ca",
        locale: "en_US"
        //images: [{}]
    }
};

const screen = {
  sm: "480px",
  md: "720px",
  lg: "1024px"
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
          lang="en"
          className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>

          <body className="min-h-full flex flex-col">
          <NavLayout />
            {children}
          </body>

        </html>
  );
}
