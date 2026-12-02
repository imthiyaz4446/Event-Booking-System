"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    setPathname(window.location.pathname);

    const storedUser = sessionStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  function logout() {
    sessionStorage.clear();
    window.location.href = "/login";
  }

  if (
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/signup"
  ) {
    return null;
  }

  if (loading || !user) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          href="/events"
          className="text-3xl font-bold luxury-title"
        >
          Event Booking System
        </Link>

        <div className="flex gap-6 font-bold">
          <Link href="/events">Home</Link>

          <Link href="/my-bookings">
            My Bookings
          </Link>

          {user.role === "ADMIN" && (
            <>
              <Link href="/admin">
                Create
              </Link>

              <Link href="/analytics">
                Analytics
              </Link>
            </>
          )}

          <button onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}