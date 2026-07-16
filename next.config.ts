import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inkingiproperties.rw"),
  title: {
    default: "Inkingi Properties | Buy, Rent & Invest in Rwanda Real Estate",
    template: "%s | Inkingi Properties",
  },
  description:
    "Inkingi Properties is Rwanda's trusted real estate platform for buying, renting, and investing in verified homes, land, and commercial property across Kigali and beyond.",
  keywords: [
    "Rwanda real estate",
    "houses for sale in Kigali",
    "apartments for rent Kigali",
    "land for sale Rwanda",
    "Inkingi Properties",
  ],
  openGraph: {
    type: "website",
    locale: "en_RW",
    url: "https://www.inkingiproperties.rw",
    siteName: "Inkingi Properties",
    title: "Inkingi Properties | Buy, Rent & Invest in Rwanda Real Estate",
    description:
      "Verified homes, land, and commercial property across Rwanda — bought, sold, and rented with clear titles.",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inkingi Properties",
    description:
      "Rwanda's trusted platform for buying, renting, and investing in property.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "Inkingi Properties",
              url: "https://www.inkingiproperties.rw",
              areaServed: "Rwanda",
              address: {
                "@type": "PostalAddress",
                streetAddress: "KG 7 Ave, Kacyiru",
                addressLocality: "Kigali",
                addressCountry: "RW",
              },
            }),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
