import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/header";
import "./globals.css";
import "./packages.css";
import "./acquisition.css";
const origin = process.env.SITE_URL || "https://vendricksystems.com";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Vendrick Systems — Websites, Business Profiles & Automation",
    template: "%s | Vendrick Systems",
  },
  description:
    "Considered websites, business profile services and focused automation for established service businesses and specialist firms. Founder-led in Miami.",
  openGraph: {
    type: "website",
    siteName: "Vendrick Systems",
    images: ["/social.png"],
  },
  twitter: { card: "summary_large_image", images: ["/social.png"] },
  verification: { google: "UokjJ1GiDNSnI6qe64sFV62ioCWARTpOHG4Rm9SBhkU" },
  robots:
    process.env.SITE_INDEXABLE === "true"
      ? { index: true, follow: true }
      : { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Link href="#main" className="skip">
          Skip to content
        </Link>
        <Header />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div>
            <Link className="footer-brand" href="/">
              <span className="logo-window"><Image src="/images/vendrick-logo.png" alt="Vendrick Systems" width={2048} height={682} className="brand-image" /></span>
            </Link>
            <p>Considered websites. Focused business systems.</p>
          </div>
          <div className="footer-links">
            <Link href="/services">Services</Link>
            <Link href="/excel-csv-automation">Excel & CSV automation</Link>
            <Link href="/guides/recurring-spreadsheet-reports">Reporting guide</Link>
            <a href="https://support.google.com/business/answer/7163406?hl=en">Working with a GBP third party</a>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <a href="tel:+17863443865">786-344-3865</a>

          </div>
          <nav className="company-footer-links" aria-label="Company information"><Link href="/careers">Careers</Link><Link href="/updates">Updates</Link><Link href="/privacy">Privacy policy</Link><Link href="/suppliers">Suppliers</Link><Link href="/investors">Investors</Link></nav>
          <p className="copyright">
            © {new Date().getFullYear()} Vendrick Systems
          </p>
        </footer>
      </body>
    </html>
  );
}
