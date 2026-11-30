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
          password:
            form.get("password"),
        }),
      }
    );

    const data =
      await response.json();

    if (data.success) {
      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );
    }

    setMessage(
      data.success
        ? "Login Successful"
        : data.error
    );
  }

  return (
    <main className="max-w-md mx-auto p-8">

      <h1 className="text-4xl font-bold luxury-title mb-6">
        Login
      </h1>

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

      <p className="mt-5">
        {message}
      </p>

    </main>
  );
}