import type { ReactNode } from "react";

type CardProps = {
  title: string;
  value?: string;
  description?: string;
  children?: ReactNode;
};

export default function Card({ title, value, description, children }: CardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          {value && <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>}
        </div>
      </div>
      {description && <p className="mt-3 text-sm text-slate-500">{description}</p>}
      {children}
    </div>
  );
}
