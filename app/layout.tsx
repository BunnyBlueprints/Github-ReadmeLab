import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-08T3GPHGWF";

const SITE_URL = "https://github-readmelab.vercel.app";
const TITLE = "ReadmeLab — Free GitHub Profile README Generator & Maker";
const DESCRIPTION =
  "Craft your GitHub Profile README in minutes with auto-fetched profile details, local & online GIFs, multiple UI layouts per section, live GitHub demo showcase, and 1-click repo push.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "GitHub Profile README Generator",
    "GitHub README Maker",
    "ReadmeLab",
    "GitHub Profile Studio",
    "GitHub Stats Card",
    "GitHub Trophies",
    "Markdown Generator",
    "Developer Portfolio",
  ],
  authors: [{ name: "BunnyBlueprints", url: "https://github.com/BunnyBlueprints" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.svg",
    apple: "/og-image.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ReadmeLab",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ReadmeLab — Zero-Auth GitHub Profile README Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-green-200 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "ReadmeLab",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Web",
              url: SITE_URL,
              image: `${SITE_URL}/og-image.png`,
              description: DESCRIPTION,
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              author: {
                "@type": "Organization",
                name: "BunnyBlueprints",
                url: "https://github.com/BunnyBlueprints",
              },
            }),
          }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
