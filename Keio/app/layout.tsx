import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://yokohama.edu.np'),
  alternates: { canonical: '/' },
  title: {
    default: "Japanese Language Courses in Nepal | Yokohama Consultancy",
    template: "%s | Yokohama Consultancy",
  },
  description: "Learn Japanese in Pokhara with Yokohama Language & Training Consultancy. Get expert JLPT and NAT-TEST preparation and guidance for studying in Japan.",
  keywords: [
    "Japanese Language Classes Nepal",
    "Study in Japan Consultancy",
    "NAT Test Preparation",
    "JLPT Exam Preparation",
    "Japan Student Visa Nepal",
    "Yokohama Consultancy Pokhara",
  ],
  authors: [{ name: "Yokohama Language & Training Consultancy" }],
  openGraph: {
    title: "Japanese Language Courses in Nepal | Yokohama Consultancy",
    description: "Japanese classes, JLPT and NAT-TEST preparation, and guidance for studying in Japan in Pokhara, Nepal.",
    url: "/",
    siteName: "Yokohama Consultancy",
    locale: "en_US",
    type: "website",
    images: [{ url: "/brand/Logo-256.webp", width: 256, height: 256, alt: "Yokohama Language & Training Consultancy" }],
  },
  twitter: {
    card: "summary",
    title: "Japanese Language Courses in Nepal | Yokohama Consultancy",
    description: "Japanese classes, JLPT and NAT-TEST preparation, and guidance for studying in Japan in Pokhara, Nepal.",
    images: ["/brand/Logo-256.webp"],
  },
  icons: {
    icon: "/brand/Logo-256.webp",
    apple: "/brand/Logo-256.webp",
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { WhatsAppButton } from "@/components/WhatsAppButton";
import Script from 'next/script';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Google Analytics Scripts */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-C2NE79MLSW" strategy="lazyOnload" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-C2NE79MLSW');
          `}
        </Script>

        {/*Schema of Organization */}
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["EducationalOrganization", "LocalBusiness"],
              "@id": "https://yokohama.edu.np/#organization",
              name: "YOKOHAMA LANGUAGE & TRAINING CONSULTANCY (P) LTD.",
              url: "https://yokohama.edu.np/",
              logo: "https://yokohama.edu.np/brand/Logo-256.webp",
              description: "Yokohama Language & Training Consultancy (P) Ltd. (\u6A2A\u6D5C\u65E5\u672C\u8A9E\u5B66\u7FD2\u5B66\u9662) is a leading and promising institution providing Japanese language courses along with counselling students for student visa to study in Japan since 20 years+ in Pokhara. It is one of the oldest consultancy of Pokhara.",
              telephone: "061-585559",
              foundingDate: "2005",
              geo: {
                "@type": "GeoCoordinates",
                latitude: 28.22403114923647,
                longitude: 83.98904848955186,
              },
              contactPoint: [
                { "@type": "ContactPoint", telephone: "061-585559", contactType: "customer service" },
                { "@type": "ContactPoint", telephone: "9812644017", contactType: "customer service" },
              ],
              email: "pkryokohama@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Chipledhunga, Lalchan Plaza 3F",
                addressLocality: "Pokhara",
                addressRegion: "Gandaki Province",
                addressCountry: "NP",
              },
              sameAs: [
                "https://www.facebook.com/pkryokohama/",
                "https://www.instagram.com/yokohamaconsultancypokhara/",
              ],
            }),
          }}
        />

        {children}
        <WhatsAppButton />
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
