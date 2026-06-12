import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import IntroLoader from "@/components/IntroLoader";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LenisProvider from "@/components/LenisProvider";
import ReferralModal from "@/components/ReferralModal";
import ExitIntentModal from "@/components/ExitIntentModal";
import Navbar from "@/components/Navbar";
import Script from "next/script";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport = {
  themeColor: "#080808",
};

export const metadata: Metadata = {
  title: "Metro Fitness Kovilpalayam | Premium 3D Gym & Fitness Center",
  description: "Experience Coimbatore's premier fitness destination. Premium strength training, cardio zone, certified personal coaches, and student plans. Located in Kovilpalayam near Pollachi.",
  manifest: "/manifest.json",
  openGraph: {
    title: "Metro Fitness Kovilpalayam | Premium Gym",
    description: "Built for champions. Discover our world-class gym facilities, expert personal trainers, and affordable memberships near Pollachi, Coimbatore.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Metro Fitness Gym interior",
      },
    ],
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon-192x192.png",
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "name": "Metro Fitness Kovilpalayam",
  "image": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  "@id": "https://metrofitnesskovilpalayam.com/#gym",
  "url": "https://metrofitnesskovilpalayam.com",
  "telephone": "+919944255210",
  "priceRange": "₹699 - ₹1799",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Cheran Nagar - Pollachi Main Road, Kovilpalayam",
    "addressLocality": "Pollachi, Coimbatore District",
    "addressRegion": "Tamil Nadu",
    "postalCode": "642110",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 10.7382557,
    "longitude": 77.0196255
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "05:30",
      "closes": "22:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "06:00",
      "closes": "20:00"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dmSans.variable} h-full scroll-smooth select-text`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="min-h-full bg-[#080808] text-white font-body selection:bg-primary selection:text-white antialiased flex flex-col">
        {/* Background Noise overlay for premium feel */}
        <div className="noise-overlay" />

        {/* Scroll Progress Line */}
        <ScrollProgress />

        {/* Custom cursor (desktop only) */}
        <CustomCursor />

        {/* Custom loading page intro animation */}
        <IntroLoader />

        <LenisProvider>
          {/* Main Navigation */}
          <Navbar />

          <main className="flex-1 flex flex-col">{children}</main>

          {/* Popups and floating widgets */}
          <FloatingWhatsApp />
          <ReferralModal />
          <ExitIntentModal />
        </LenisProvider>

        {/* PWA Service Worker Registration */}
        <Script id="register-sw" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js').then(
                  function(registration) {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                  },
                  function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                  }
                );
              });
            }
          `}
        </Script>
      </body>
    </html>
  );
}
