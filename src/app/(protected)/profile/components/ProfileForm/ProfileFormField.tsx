import type { ReactNode } from "react";

export default function ProfileFormField({
  label,
  icon,
  children,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-gray-800">{label}</label>
      <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-gray-100 px-3 py-2.5 transition-all focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-100 sm:px-3.5">
        <span className="shrink-0 text-[rgba(76,102,154,1)]">{icon}</span>
        {children}
      </div>
    </div>
  );
}
