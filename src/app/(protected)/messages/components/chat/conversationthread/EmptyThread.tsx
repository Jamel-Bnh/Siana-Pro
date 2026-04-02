"use client";

import { ArrowLeft } from "lucide-react";

export function EmptyThread() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#f5f0eb] px-8 text-center">
      <div
        style={{ color: "var(--chat-accent)" }}
        className="rounded-full bg-white p-4 shadow-sm"
      >
        <ArrowLeft className="h-8 w-8" />
      </div>
      <h2 className="mt-5 text-2xl font-semibold text-[#221712]">
        Sélectionnez une conversation
      </h2>
      <p className="mt-2 max-w-md text-[15px] leading-7 text-[#84695a]">
        Vos messages, images partagées et statuts de lecture apparaîtront ici.
      </p>
    </div>
  );
}
