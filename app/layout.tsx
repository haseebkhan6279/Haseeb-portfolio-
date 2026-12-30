import { Archivo } from "next/font/google";
import AppProviders from "@/components/providers/AppProviders";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import PortfolioJsonLd from "@/components/seo/PortfolioJsonLd";
import { rootMetadata } from "@/lib/metadata";
import "./globals.css";

const archivo = Archivo({ variable: "--font-body", subsets: ["latin"], axes: ["wdth"] });

export const metadata = rootMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e7eaee",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={archivo.variable}
      suppressHydrationWarning
    >
      <head>
        <PortfolioJsonLd />
      </head>
      <body className="min-h-screen overflow-x-clip antialiased" suppressHydrationWarning>
        <AppProviders>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
