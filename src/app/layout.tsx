import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://sochanp.com"),
  title: {
    default: "Socha IT Solutions | Thoughtful Technology, Useful Outcomes",
    template: "%s | Socha IT Solutions"
  },
  description:
    "Socha IT Solutions designs and develops websites, digital products, and practical software experiences for ambitious businesses.",
  openGraph: {
    title: "Socha IT Solutions",
    description: "We turn ambitious ideas into useful digital products.",
    url: "https://sochanp.com",
    siteName: "Socha IT Solutions",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
