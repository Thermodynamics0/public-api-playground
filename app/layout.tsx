import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

/* ─── Next.js font optimisation (no @import needed in CSS) ─── */
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Public API Playground 🚀",
  description:
    "Explore Dog Images, Random Jokes, User Profiles, JSONPlaceholder, Weather, Pokémon, and Country data in one interactive interface. Built with Next.js & React.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        {/* Fixed decorative background */}
        <div className="page-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
