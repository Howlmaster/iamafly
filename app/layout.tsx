import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "iamafly — Books for the Unlucky",
  description:
    "A collection of e-books for those who feel like the universe is always conspiring against them. You are not alone. Connect your wallet and find your story.",
  keywords: ["ebooks", "bad luck", "crypto", "web3", "literary fiction"],
  openGraph: {
    title: "iamafly — Books for the Unlucky",
    description: "You are not alone. Find your story.",
    url: "https://imafly.online",
    siteName: "iamafly",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased`}>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
