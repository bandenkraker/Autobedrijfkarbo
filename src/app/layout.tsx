import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from '@/components/navigation/Header';
import Footer from '@/components/navigation/Footer';
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Autobedrijf Karbo",
  description: "Verkoop en inkoop van betrouwbare occasions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
