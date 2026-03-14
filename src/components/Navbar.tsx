"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-black text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">FleetOps</h1>

      <nav className="flex gap-6">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/drivers">Drivers</Link>
        <Link href="/vehicles">Vehicles</Link>
        <Link href="/trips">Trips</Link>
      </nav>

      <div className="flex gap-4">
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
    </header>
  );
}
