import type { Metadata } from "next";
import { Syne, Fira_Code } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Video Creator — AI Pipeline",
  description: "Turn any idea into a full video production plan with scenes, image prompts, and video shot prompts.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${syne.variable} ${firaCode.variable} min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
