"use client";

import { useState } from "react";

export default function Login() {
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
      "/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      }
    );

    const data =
      await response.json();

    if (data.success) {
     sessionStorage.setItem(
  "token",
  data.token
);

sessionStorage.setItem(
  "user",
  JSON.stringify(data.user)
);
      window.location.href =
        "/events";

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

        <div className="absolute top-20 left-24 text-[120px] rotate-12 text-amber-400 animate-pulse">
          🎭
        </div>

        <div className="absolute top-20 right-24 text-[120px] -rotate-12 text-blue-400 animate-pulse">
          🎵
        </div>

        <div className="absolute bottom-24 left-24 text-[120px] rotate-6 text-amber-300 animate-pulse">
          🎟️
        </div>

        <div className="absolute bottom-24 right-24 text-[120px] -rotate-6 text-blue-300 animate-pulse">
          🎤
        </div>

      </div>

      <div className="relative z-10 max-w-md mx-auto text-center -mt-24">

        <h1 className="text-4xl font-bold luxury-title mb-3 whitespace-nowrap">
  Event Booking System
</h1>


        <h2 className="text-3xl font-bold luxury-title mb-6">
          Login
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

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
            type="submit"
            className="gold-button w-full py-3 rounded-lg"
          >
            Login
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