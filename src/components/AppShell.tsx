"use client";

import { useEffect, useState, type ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getSession } from "@/lib/auth";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const update = () => setIsAuthed(Boolean(getSession()));
    update();
    window.addEventListener("storage", update);
    window.addEventListener("fleetops-auth", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("fleetops-auth", update);
    };
  }, []);

  if (isAuthed) {
    return (
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar />
        <main className="flex-1 px-6 py-10 md:px-10">{children}</main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
