import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20">
      <div className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-500">
          FleetOps Platform
        </p>
        <h1 className="text-4xl font-semibold text-slate-900 md:text-5xl">
          Modern fleet management for safer, smarter operations.
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Manage vehicles, drivers, trips, and compliance in one connected SaaS
          workspace. FleetOps helps teams move faster with real-time visibility and
          automated reporting.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500"
            href="/register"
          >
            Get Started
          </Link>
          <Link
            className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:border-blue-400"
            href="/login"
          >
            Sign In
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Unified Visibility",
            copy: "Track fleet KPIs, driver performance, and asset uptime in real time.",
          },
          {
            title: "Compliance Ready",
            copy: "Automate ELD logs, safety events, and inspection reporting.",
          },
          {
            title: "Operational Control",
            copy: "Plan routes, manage loads, and keep maintenance on schedule.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
