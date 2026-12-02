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
    images: [{ url: "/images/lagos-landing-2026.png", width: 1080, height: 1350, alt: "Lagos Landing — December 2026 event poster" }],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lagos Landing — December 2026",
    description: "Gidicruise × Duretti Confetti × The Beat Group present Lagos Landing.",
    images: ["/images/lagos-landing-2026.png"],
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
