import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import MainContent from "@/components/MainContent";
import ContentProtection from "@/components/ContentProtection";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Angelo Iandolo - Full Stack Developer",
  description: "Portfolio personale di Angelo Iandolo - Sviluppatore Full Stack, Perito Informatico",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <ContentProtection>
            <Navbar />
            <MainContent>
              {children}
            </MainContent>
            <Footer />
          </ContentProtection>
        </Providers>
      </body>
    </html>
  );
}
