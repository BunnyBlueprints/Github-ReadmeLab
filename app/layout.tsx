import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://github-readmelab.vercel.app";
const TITLE = "ReadmeLab : GitHub Profile README Studio";
const DESCRIPTION =
  "Craft your GitHub Profile README in minutes with auto-fetched profile details, local & online GIFs, multiple UI layouts per section, live GitHub demo showcase, and 1-click repo push.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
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
        {children}
      </body>
    </html>
  );
}
