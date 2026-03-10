import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hiba KM - MERN Stack Developer",
  description:
    "Product-focused MERN Stack Developer with startup experience building production systems. Currently building Liklot.",
  keywords: [
    "MERN Stack",
    "Full Stack Developer",
    "React",
    "Node.js",
    "Next.js",
    "MongoDB",
    "TypeScript",
    "Hiba KM",
  ],
  openGraph: {
    title: "Hiba KM - MERN Stack Developer",
    description:
      "Product-focused MERN Stack Developer with startup experience building production systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased noise-bg`}
      >
        {children}
      </body>
    </html>
  );
}
