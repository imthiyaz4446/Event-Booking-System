"use client";

import { useState } from "react";

export default function Signup() {
  const [message, setMessage] =
    useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const form = new FormData(
      e.currentTarget
    );

    const response = await fetch(
      "/api/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          password:
            form.get("password"),
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      sessionStorage.clear();

      setMessage(
        "Signup successful!"
      );

      setTimeout(() => {
        window.location.href =
          "/login";
      }, 1000);

      return;
    }

    setMessage(data.error);
  }

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">

      <div className="luxury-bg">
        <div className="luxury-circle-1"></div>
        <div className="luxury-circle-2"></div>
        <div className="luxury-circle-3"></div>
      </div>

      <div className="absolute inset-0 opacity-[0.12]">

        <div className="absolute top-20 left-24 text-[120px] rotate-12 text-amber-50 animate-pulse">
          🎭
        </div>

        <div className="absolute top-20 right-24 text-[120px] -rotate-12 text-blue-50 animate-pulse">
          🎵
        </div>

        <div className="absolute bottom-24 left-24 text-[120px] rotate-6 text-amber-50 animate-pulse">
          🎟️
        </div>

        <div className="absolute bottom-24 right-24 text-[120px] -rotate-6 text-blue-50 animate-pulse">
          🎤
        </div>

      </div>

      <div className="relative z-10 max-w-md mx-auto text-center">

        <h1 className="text-4xl font-bold luxury-title mb-6 whitespace-nowrap">
          Event Booking System
        </h1>

        <h2 className="text-3xl font-bold luxury-title mb-6">
          Sign Up
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            name="name"
            placeholder="Name"
            className="w-full p-3 rounded"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded"
            required
          />

          <button
            className="gold-button w-full py-3 rounded-lg"
            type="submit"
          >
            Sign Up
          </button>
        </form>

        {message && (
          <p className="mt-5">
            {message}
          </p>
        )}

      </div>

    </main>
  );
}