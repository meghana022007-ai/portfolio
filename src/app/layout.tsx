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
  themeColor: "#050304",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://meghana-portfolio.vercel.app"),
  title: "Meghana N — Frontend Developer & CS Undergraduate",
  description:
    "Personal portfolio of Meghana N — Computer Science and Engineering undergraduate focused on frontend development, UI/UX design, accessible interfaces, and application security.",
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
    title: "Meghana N — Building digital experiences with purpose.",
    description:
      "Cinematic developer portfolio of Meghana N — Computer Science Undergraduate, Frontend Developer, UI/UX Enthusiast.",
    type: "website",
    locale: "en_IN",
    siteName: "Meghana N",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meghana N — Frontend Developer & CS Undergraduate",
    description:
      "Building digital experiences with purpose. Explore projects, skills, and experience.",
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
      <body className="bg-obsidian text-ivory font-sans antialiased overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-crimson focus:text-ivory focus:rounded-full focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
