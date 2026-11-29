import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Event Booking System",
  description: "Event Booking System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-gray-100 min-h-screen">
        <nav className="bg-blue-700 text-white p-4">
          <div className="max-w-6xl mx-auto flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/signup">Signup</Link>
            <Link href="/login">Login</Link>
            <Link href="/admin">Admin</Link>
            <Link href="/my-bookings">
              My Bookings
            </Link>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto py-6">
          {children}
        </div>
      </body>
    </html>
  );
}