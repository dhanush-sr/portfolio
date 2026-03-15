import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Dhanush Shankar Reddy — AI & ML Engineer",
  description:
    "Portfolio of Dhanush Shankar Reddy — AI Engineer & Product Builder. Building intelligent systems that bridge computer vision, machine learning, and real-world applications.",
  keywords: ["AI Engineer", "Machine Learning", "Computer Vision", "Portfolio", "PES University"],
  authors: [{ name: "Dhanush Shankar Reddy" }],
  openGraph: {
    title: "Dhanush Shankar Reddy — AI & ML Engineer",
    description: "Building AI-powered systems that bridge computer vision, machine learning, and real-world applications.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-background text-text-primary font-body antialiased">
        {children}
      </body>
    </html>
  );
}
