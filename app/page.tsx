import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-black" />

      <div className="absolute w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-pulse top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse bottom-10 right-10"></div>

<div className="absolute top-24 left-24 animate-pulse text-8xl opacity-30">
  🎭
</div>

<div className="absolute top-24 right-24 animate-pulse text-8xl opacity-30">
  🎵
</div>

<div className="absolute bottom-24 left-24 animate-pulse text-8xl opacity-30">
  🎟️
</div>

<div className="absolute bottom-24 right-24 animate-pulse text-8xl opacity-30">
  🎤
</div>
      <div className="relative z-10 text-center max-w-4xl px-4">


        <h1 className="text-4xl md:text-7xl font-bold luxury-title mb-4">
          Event Booking System
        </h1>

        <p className="text-xl text-gray-300 mb-10">
          Discover Amazing Events and unforgettable experiences.
        </p>

        <div className="flex justify-center gap-4 mb-12">

          <Link href="/login">
            <button className="gold-button px-8 py-3 rounded-lg">
              Login
            </button>
          </Link>

          <Link href="/signup">
            <button className="glass-card px-8 py-3 rounded-lg">
              Signup
            </button>
          </Link>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">

        </div>

      </div>

    </main>
  );
}