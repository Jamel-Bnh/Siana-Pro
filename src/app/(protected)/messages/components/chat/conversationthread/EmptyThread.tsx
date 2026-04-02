"use client";

import { ArrowLeft } from "lucide-react";

export function EmptyThread() {
  return (
    <div
      style={{ backgroundColor: "var(--chat-accent-soft-bg)" }}
      className="flex h-full flex-col items-center justify-center px-8 text-center"
    >
      <div
        style={{ color: "var(--chat-accent)" }}
        className="rounded-full bg-white p-4 shadow-sm"
      >
        <ArrowLeft className="h-8 w-8" />
      </div>
      <h2
        style={{ color: "var(--chat-accent-strong)" }}
        className="mt-5 text-2xl font-semibold"
      >
        Sélectionnez une conversation
      </h2>
      <p
        style={{ color: "var(--chat-accent-muted)" }}
        className="mt-2 max-w-md text-[15px] leading-7"
      >
        Vos messages, images partagées et statuts de lecture apparaîtront ici.
      </p>
    </div>
  );
}
