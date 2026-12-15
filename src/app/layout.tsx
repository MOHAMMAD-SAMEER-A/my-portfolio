import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammad Sameer A | Co-Founder @ Vectroplex Technologies & Systems Builder",
  description: "Portfolio of Mohammad Sameer A — Co-Founder at Vectroplex Technologies, AI & Cyber-Physical Systems Builder, and B.Tech Information Technology ('29) undergraduate architecting FinCore.",
  keywords: [
    "Mohammad Sameer A",
    "Vectroplex Technologies",
    "FinCore",
    "AI & Cyber-Physical Systems",
    "Software Developer",
    "Java Developer",
    "Python Developer",
    "React Developer",
    "Next.js",
    "B.Tech Information Technology",
    "Developer Portfolio"
  ],
  authors: [{ name: "Mohammad Sameer A" }],
  creator: "Mohammad Sameer A",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mohammadsameer.dev", // Will be resolved dynamically
    title: "Mohammad Sameer A | Co-Founder @ Vectroplex Technologies",
    description: "AI & Cyber-Physical Systems Builder architecting FinCore and scalable full-stack cloud applications.",
    siteName: "Mohammad Sameer A Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 1024,
        height: 1024,
        alt: "Mohammad Sameer A Profile Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Sameer A | Co-Founder @ Vectroplex Technologies",
    description: "AI & Cyber-Physical Systems Builder architecting FinCore and scalable full-stack cloud applications.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} antialiased font-sans`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
