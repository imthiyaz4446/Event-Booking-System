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
  description: "Premium Event Booking Platform",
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
      <body>
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

            <Link
              href="/"
              className="text-3xl font-bold luxury-title"
            >
              Event Booking System
            </Link>

            <div className="flex gap-6 text-white">

              <Link
                href="/"
                className="hover:text-amber-400 transition"
              >
                Home
              </Link>

              <Link
                href="/admin"
                className="hover:text-amber-400 transition"
              >
                Admin
              </Link>

              <Link
                href="/my-bookings"
                className="hover:text-amber-400 transition"
              >
                My Bookings
              </Link>

              <Link
                href="/login"
                className="hover:text-amber-400 transition"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="hover:text-amber-400 transition"
              >
                Signup
              </Link>

            </div>

          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </div>
      </body>
    </html>
  );
}