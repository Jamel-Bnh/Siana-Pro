"use client";

import React from "react";

interface PaginationProps {
  page: number;
  setPage: (n: number) => void;
  total: number;
}

export default function Pagination({ page, setPage, total }: PaginationProps) {
  // Always show: prev, 1, 2, 3, ..., 12, next (as in image)
  const getPages = () => {
    const pages: (number | "...")[] = [];
    if (total <= 6) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    // Show first 3, ellipsis, last page
    pages.push(1, 2, 3);
    if (page > 4) pages.push("...");
    if (page > 3 && page < total - 1) {
      if (!pages.includes(page)) pages.push(page);
    }
    if (page < total - 2) pages.push("...");
    pages.push(total);
    // Deduplicate
    return pages;
  };

  const btnBase =
    "w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors border";
  const activeBtn = "bg-blue-600 text-white border-blue-600";
  const inactiveBtn = "bg-white text-gray-700 border-gray-200 hover:bg-gray-50";
  const arrowBtn =
    "w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors";

  return (
    <nav className="flex items-center gap-1.5" aria-label="Pagination">
      {/* Prev */}
      <button
        className={arrowBtn}
        onClick={() => setPage(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="Page précédente"
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {getPages().map((p, i) =>
        p === "..." ? (
          <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-gray-400 text-sm">
            …
          </span>
        ) : (
          <button
            key={p}
            className={`${btnBase} ${p === page ? activeBtn : inactiveBtn}`}
            onClick={() => setPage(p as number)}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        className={arrowBtn}
        onClick={() => setPage(Math.min(total, page + 1))}
        disabled={page === total}
        aria-label="Page suivante"
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </nav>
  );
}