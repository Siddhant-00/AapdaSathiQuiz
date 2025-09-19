import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google"; // valid fonts
import "./globals.css";

// Replace Geist with Inter
const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Replace Geist_Mono with Roboto Mono
const geistMono = Roboto_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AapdaSathi Quiz",
  description: "AapdaSathi helps students to learn about disaster management and ehnaces their knowledge and preparedness about natural calamities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
