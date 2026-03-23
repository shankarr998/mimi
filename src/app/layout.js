import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Shankar S — Senior Software Engineer",
  description:
    "Senior Software Engineer with 5 years of experience building scalable frontend solutions and AI-powered applications. Expert in React.js, TypeScript, and full-stack development.",
  openGraph: {
    title: "Shankar S — Senior Software Engineer",
    description:
      "Senior Software Engineer with 5 years of experience building scalable frontend solutions and AI-powered applications.",
    type: "website",
    siteName: "Shankar S",
  },
  twitter: {
    card: "summary",
    title: "Shankar S — Senior Software Engineer",
    description:
      "Senior Software Engineer with 5 years of experience building scalable frontend solutions and AI-powered applications.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
