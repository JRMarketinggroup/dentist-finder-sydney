import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Dentists Sydney | Find a Local Dentist Near You",
    template: "%s | Dentists Sydney",
  },
  description:
    "Find a trusted dentist in Sydney. We connect you with quality local dental professionals for check-ups, emergency care, cosmetic treatments and more.",
  metadataBase: new URL("https://dentistssydney.com.au"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
