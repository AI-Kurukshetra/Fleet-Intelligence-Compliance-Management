"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearSession } from "@/lib/auth";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Drivers", href: "/drivers" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Trips", href: "/trips" },
  { label: "Loads", href: "/loads" },
  { label: "Inspections", href: "/inspections" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    clearSession();
    router.push("/login");
  };

  return (
    <aside className="flex min-h-screen w-64 flex-col bg-slate-950 px-6 py-8 text-white">
      <Link className="text-xl font-semibold" href="/dashboard">
        FleetOps
      </Link>

      <nav className="mt-10 flex flex-1 flex-col gap-2 text-sm">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              className={`rounded-lg px-4 py-2 transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
              href={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        className="rounded-lg border border-white/10 px-4 py-2 text-left text-sm text-slate-200 hover:border-blue-400 hover:text-white"
        type="button"
        onClick={handleLogout}
      >
        Logout
      </button>
    </aside>
  );
}
