import type { Metadata, Viewport } from "next";
import { Anton, Inter_Tight, Fraunces } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const fraunces = Fraunces({
  weight: ["700"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111116",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-beige-three-7gh9o4foe1.vercel.app"),
  title: "Meghana N — Developer, Designer & Security Enthusiast",
  description:
    "Hi, I'm Meghana. I'm a Computer Science undergraduate passionate about frontend development, UI/UX design and application security.",
  keywords: [
    "Meghana N",
    "Frontend Developer",
    "UI/UX Design",
    "Computer Science",
    "Next.js",
    "React.js",
    "Application Security",
    "Chennai",
  ],
  authors: [{ name: "Meghana N" }],
  openGraph: {
    title: "Meghana N — Developer. Designer. Security enthusiast.",
    description:
      "I'm a Computer Science undergraduate passionate about frontend development, UI/UX design and application security.",
    type: "website",
    locale: "en_IN",
    siteName: "Meghana N",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meghana N — Developer. Designer. Security enthusiast.",
    description:
      "I enjoy building digital experiences that are intuitive, accessible and secure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${interTight.variable} ${fraunces.variable}`}
    >
      <body className="bg-charcoal text-ink font-sans antialiased overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-charcoal focus:rounded-full focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
