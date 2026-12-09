/* eslint-disable @next/next/no-page-custom-font -- External font links are an explicit design requirement. */
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08090c",
};

const description =
  "Portfolio of Nirvaya Ligal, a Quality Assurance tester based in Pokhara, Nepal, focused on manual testing, API testing, Playwright automation, TypeScript, Postman, SQL, and software quality assurance.";

export const metadata: Metadata = {
  title: "Nirvaya Ligal | Quality Assurance tester  & Software Tester",
  description,
  openGraph: {
    title: "Nirvaya Ligal | Quality Assurance tester  & Software Tester",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirvaya Ligal | Quality Assurance tester & Software Tester",
    description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700&family=Sora:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
