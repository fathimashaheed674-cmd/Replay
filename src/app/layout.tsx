import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Fraunces } from "next/font/google";
import { ReplayProvider } from "@/context/ReplayContext";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Replay — Your Spotify Listening History",
  description:
    "Explore your Spotify Extended Streaming History privately in your browser. No server uploads, no login, nothing stored.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink font-sans selection:bg-mustard selection:text-ink">
        <div className="paper-grain" aria-hidden="true" />
        <div className="relative z-10 min-h-screen flex flex-col">
          <ReplayProvider>{children}</ReplayProvider>
        </div>
      </body>
    </html>
  );
}
