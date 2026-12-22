import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

import Header from "./components/Header";

const figtree = Figtree({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KyleCodes",
  description:
    "Kyle Abrahamse is a Full Stack developer specialising in React, Next.js and WordPress. View my projects and get in touch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={figtree.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
