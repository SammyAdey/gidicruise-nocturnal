import type { Metadata } from "next";
import "./globals.css";
import { AudioProvider } from "@/components/AudioProvider";
import { FloatingAudioButton } from "@/components/FloatingAudioButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://gidicruise.com"),
  title: "Lagos Landing — Gidicruise | December 2026",
  description: "Gidicruise × Duretti Confetti × The Beat Group present Lagos Landing. December 16, 21 & 28, 2026.",
  openGraph: {
    title: "Lagos Landing — December 2026",
    description: "Gidicruise × Duretti Confetti × The Beat Group. Your December starts here.",
    url: "https://gidicruise.com",
    siteName: "Gidicruise",
    images: [{ url: "/images/og-lagos-landing.png", width: 1200, height: 630, alt: "Lagos Landing — December 16, 21 and 28, 2026" }],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lagos Landing — December 2026",
    description: "Gidicruise × Duretti Confetti × The Beat Group present Lagos Landing.",
    images: ["/images/og-lagos-landing.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <AudioProvider>
          {children}
          <FloatingAudioButton />
        </AudioProvider>
      </body>
    </html>
  );
}
