import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Space_Grotesk } from "next/font/google";
import MotionProvider from "./components/MotionProvider";
import Navbar from "./components/Navbar";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MATT Construction | Building Meaningful Spaces",
  description:
    "Great Leaders, Great Builders, Great People — California's premier commercial general contractor.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-neutral-950 font-sans text-stone-100">
        <SmoothScrollProvider>
          <MotionProvider>
            <Navbar />
            {children}
          </MotionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
