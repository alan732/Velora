import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Quotation",
  description:
    "Request a tailored quotation from VELORA Home Care. Share the details of your home and we'll prepare a quotation around your needs.",
  openGraph: {
    title: "Contact & Quotation | VELORA Home Care",
    description: "Request a tailored home cleaning quotation.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
