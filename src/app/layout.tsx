import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { restaurant } from "@/data/restaurant";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#86172B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Drishti Delight Cafe (DDC) — The Cheela House | Durg",
  description:
    "Discover the art of cheela at Drishti Delight Cafe, Borsi Road, Durg. A warm modern vegetarian cafe serving freshly prepared cheelas, comforting snacks, masala chai, and cold coffee.",
  keywords: [
    "Drishti Delight Cafe",
    "DDC Durg",
    "The Cheela House",
    "Cheela in Durg",
    "Vegetarian Cafe Borsi Road",
    "Best Cafe in Durg",
  ],
  openGraph: {
    title: "Drishti Delight Cafe (DDC) — The Cheela House",
    description:
      "Good food. Great mood. Pure delight. Visit Drishti Delight Cafe on Borsi Road, Durg for freshly prepared cheelas and comforting cafe favourites.",
    type: "website",
    locale: "en_IN",
    siteName: "Drishti Delight Cafe",
    images: [
      {
        url: "/images/hero/hero-cheela.jpg",
        width: 1024,
        height: 1280,
        alt: "Signature golden cheela at Drishti Delight Cafe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Drishti Delight Cafe (DDC) — The Cheela House",
    description:
      "Freshly prepared flavours, delightful bites, and a taste worth coming back for.",
    images: ["/images/hero/hero-cheela.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: restaurant.name,
    alternateName: `${restaurant.shortName} — ${restaurant.tagline}`,
    description: restaurant.description,
    servesCuisine: ["Indian", "Vegetarian", "Cafe"],
    telephone: restaurant.phone.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.line1,
      addressLocality: restaurant.address.city,
      addressRegion: restaurant.address.state,
      postalCode: restaurant.address.postalCode,
      addressCountry: restaurant.address.country,
    },
    hasMap: restaurant.googleMaps.url,
    openingHours: "Mo-Su 08:00-22:00",
    image: "/images/hero/hero-cheela.jpg",
  };

  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-[#FFF9F2] text-[#262222] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
