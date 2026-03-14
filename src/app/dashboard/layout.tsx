import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Drivers", href: "/drivers" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Trips", href: "/trips" },
  { label: "Loads", href: "/loads" },
  { label: "Inspections", href: "/inspections" },
  { label: "Alerts", href: "/alerts" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl">
        <aside className="hidden w-64 flex-col gap-6 bg-slate-950 px-6 py-8 text-white lg:flex">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-200">
              Fleet Ops
            </p>
            <h2 className="mt-2 text-xl font-semibold">Operations Hub</h2>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className="rounded-xl border border-transparent px-4 py-2 text-slate-200 transition hover:border-emerald-300/40 hover:bg-emerald-300/10 hover:text-white"
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 bg-white px-6 py-10 sm:px-10 lg:px-12">
          {children}
        </main>
      </div>
    </div>
  );
}
