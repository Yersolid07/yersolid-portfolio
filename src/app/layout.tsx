import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Yermia Turangan | Full-Stack & ML Engineer",
  description: "Portfolio of Yermia Turangan, Informatics Engineering student and passionate Full-Stack/ML Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased selection:bg-primary/30 cursor-none`}>
        <CustomCursor />
        <LayoutWrapper>
          <div className="fixed inset-0 -z-10 h-full w-full bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:32px_32px]" />
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
