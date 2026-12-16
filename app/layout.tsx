import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReadmeLab : GitHub Profile README Studio",
  description:
    "Craft your GitHub Profile README in minutes with auto-fetched profile details, local & online GIFs, multiple UI layouts per section, live GitHub demo showcase, and 1-click repo push.",
  icons: {
    icon: "/logo.svg",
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
