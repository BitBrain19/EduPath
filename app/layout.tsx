import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EduPath Consultancy | Best Education Consultancy in Kathmandu, Nepal",
  description: "Nepal's most trusted education consultancy, guiding students to top universities worldwide since 2009. Expert guidance for Australia, USA, UK, Canada & Japan.",
  keywords: "education consultancy, study abroad, Nepal, Kathmandu, Australia, USA, UK, Canada, Japan",
  openGraph: {
    title: "EduPath Consultancy | Best Education Consultancy in Kathmandu",
    description: "Expert guidance for studying abroad. Free counseling to help you choose the right path.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

