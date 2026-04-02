"use client";

import Link from "next/link";
import { Search } from "lucide-react";

export function EmptyInbox() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
      <div
        style={{
          backgroundColor: "var(--chat-accent-soft-bg)",
          color: "var(--chat-accent)",
        }}
        className="rounded-full p-4"
      >
        <Search className="h-8 w-8" />
      </div>
      <h2
        style={{ color: "var(--chat-accent-strong)" }}
        className="mt-5 text-2xl font-semibold"
      >
        Aucune discussion
      </h2>
      <p
        style={{ color: "var(--chat-accent-muted)" }}
        className="mt-2 max-w-md text-[15px] leading-7"
      >
        Commencez depuis la fiche d&apos;un artisan avec le bouton{" "}
        <span style={{ color: "var(--chat-accent)" }} className="font-semibold">
          Contacter
        </span>
        .
      </p>
      <Link
        href="/artisans"
        style={{ backgroundColor: "var(--chat-accent)" }}
        className="mt-6 inline-flex rounded-full px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
      >
        Parcourir les artisans
      </Link>
    </div>
  );
}
