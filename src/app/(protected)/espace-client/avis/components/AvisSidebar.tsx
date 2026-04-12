import { SquarePen } from "lucide-react";

import type { PublicArtisan } from "@/types/public-services";

import type { PendingReview } from "../hooks/useMesAvis";
import { firstLetter, formatDateShort } from "../hooks/avis-format";

type AvisSidebarStats = {
  totalReviews: number;
  totalPublished: number;
  averageRating: number;
  pendingCount: number;
};

type AvisSidebarProps = {
  loading: boolean;
  pendingReviews: PendingReview[];
  artisanByPartnerId: Record<number, PublicArtisan>;
  stats: AvisSidebarStats;
  busyPartnerId: number | null;
  onCreateForPartner: (partnerId: number) => void;
  onCreateGlobal: () => void;
};

export default function AvisSidebar({
  loading,
  pendingReviews,
  artisanByPartnerId,
  stats,
  busyPartnerId,
  onCreateForPartner,
  onCreateGlobal,
}: AvisSidebarProps) {
  return (
    <aside className="space-y-5">
      <article className="rounded-3xl bg-[#dfe8f8] p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-[35px] font-bold leading-10 text-[#1e4ea7]">
            En attente
            <br />
            d&apos;avis
          </h2>
          <span className="inline-flex min-h-9 min-w-17 items-center justify-center rounded-2xl bg-white px-3 text-center text-[12px] font-bold leading-4 text-[#2b5ec4]">
            {stats.pendingCount}
            <br />
            services
          </span>
        </div>

        <div className="space-y-3">
          {loading
            ? Array.from({ length: 2 }).map((_, index) => (
                <div
                  key={`pending-skeleton-${index}`}
                  className="h-22 skeleton-alive rounded-2xl bg-[#edf3ff]"
                />
              ))
            : pendingReviews.slice(0, 3).map((item) => {
                const artisan = artisanByPartnerId[item.partnerId];
                const avatar = artisan?.avatar;

                return (
                  <div
                    key={item.partnerId}
                    className="flex items-center gap-3 rounded-2xl bg-white px-3 py-3 shadow-[0_1px_4px_rgba(15,23,40,0.08)]"
                  >
                    {avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={avatar}
                        alt={item.partnerName}
                        className="h-11 w-11 rounded-full object-cover"
                      />
                    ) : (
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#dbe7fb] text-sm font-bold text-[#244f9d]">
                        {firstLetter(item.partnerName)}
                      </span>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[20px] font-bold leading-6 text-[#162238]">
                        {item.partnerName}
                      </p>
                      <p className="text-[14px] text-[#7991b8]">
                        Terminee le {formatDateShort(item.completedAt)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onCreateForPartner(item.partnerId)}
                      disabled={busyPartnerId === item.partnerId}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d5e1f7] text-[#1f5fe0] transition-colors hover:bg-[#ecf2ff] disabled:cursor-wait disabled:opacity-55"
                      aria-label="Ajouter un avis"
                    >
                      <SquarePen className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
        </div>

        {!loading && pendingReviews.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-white px-3 py-3 text-sm text-[#5e759b]">
            Aucun service en attente d&apos;avis.
          </p>
        ) : null}

        <button
          type="button"
          onClick={onCreateGlobal}
          disabled={pendingReviews.length === 0}
          className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1e57d8] px-4 text-[17px] font-semibold text-white transition-colors hover:bg-[#184ab8] disabled:cursor-not-allowed disabled:bg-[#89a5e2]"
        >
          Laisser un avis global
        </button>
      </article>

      <article className="rounded-3xl border border-[#d2def3] bg-[#f8fbff] p-5">
        <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#3f62a7]">
          Votre impact
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[#eaf1ff] px-3 py-4 text-center">
            <p className="text-[34px] font-black leading-none text-[#1f56c9]">
              {stats.totalPublished || stats.totalReviews}
            </p>
            <p className="mt-1 text-[14px] font-semibold text-[#45619b]">Avis publies</p>
          </div>
          <div className="rounded-2xl bg-[#f0f4fa] px-3 py-4 text-center">
            <p className="text-[34px] font-black leading-none text-[#9f4a17]">
              {stats.averageRating.toFixed(1)}
            </p>
            <p className="mt-1 text-[14px] font-semibold text-[#4f648f]">Moyenne donnee</p>
          </div>
        </div>
      </article>
    </aside>
  );
}
