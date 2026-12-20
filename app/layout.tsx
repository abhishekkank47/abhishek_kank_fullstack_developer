import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhishek Kank   Full Stack Developer, Pune",
  description:
    "Abhishek Kank is a full stack developer in Pune building production-grade web apps, REST APIs and real-time systems with Node.js, TypeScript, Next.js, PostgreSQL and Docker.",
  openGraph: {
    type: "website",
    title: "Abhishek Kank   Full Stack Developer, Pune",
    description:
      "Full stack developer in Pune building production-grade web apps, REST APIs and real-time systems   from database schema to deployed UI.",
    images: ["/preview.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%2064%2064'%3E%3Crect%20width%3D'64'%20height%3D'64'%20rx%3D'14'%20fill%3D'%23e6ebed'%2F%3E%3Ctext%20x%3D'32'%20y%3D'45'%20font-family%3D'Arial%2CHelvetica%2Csans-serif'%20font-size%3D'38'%20font-weight%3D'700'%20text-anchor%3D'middle'%20fill%3D'%230d0d0d'%3EA%3C%2Ftext%3E%3C%2Fsvg%3E"
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/redditsans/v6/EYq3maFOxq1T_-ETdN7EKQNre5Y.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
