import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://velora-homecare.vercel.app"),
  title: {
    default: "VELORA Home Care — A Higher Standard of Clean",
    template: "%s | VELORA Home Care",
  },
  description:
    "VELORA Home Care offers premium residential cleaning services across the United Kingdom. Thoughtful, detail-oriented home cleaning for discerning homeowners.",
  keywords: [
    "luxury cleaning",
    "home care",
    "residential cleaning",
    "premium cleaning",
    "UK cleaning service",
    "deep cleaning",
    "end of tenancy cleaning",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "VELORA Home Care",
    title: "VELORA Home Care — A Higher Standard of Clean",
    description:
      "Premium residential cleaning services across the United Kingdom. Thoughtful, detail-oriented home cleaning.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VELORA Home Care — A Higher Standard of Clean",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VELORA Home Care — A Higher Standard of Clean",
    description: "Premium residential cleaning services across the United Kingdom.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
