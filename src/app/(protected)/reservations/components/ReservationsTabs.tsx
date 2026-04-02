import type { ReservationTab } from "../hooks/useReservations";

interface ReservationsTabsProps {
  activeTab: ReservationTab;
  stats: Record<ReservationTab, number>;
  onTabChange: (tab: ReservationTab) => void;
}

const TAB_CONFIG: Array<{
  key: ReservationTab;
  label: string;
  badgeClass?: string;
}> = [
  { key: "all", label: "Tout voir" },
  { key: "pending", label: "En attente", badgeClass: "bg-[#ffe8d7] text-[#ff6b00]" },
  { key: "confirmed", label: "Confirmé", badgeClass: "bg-[#dcfce7] text-[#18a15f]" },
  { key: "completed", label: "Terminé" },
  { key: "cancelled", label: "Annulé" },
];

export default function ReservationsTabs({
  activeTab,
  stats,
  onTabChange,
}: ReservationsTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-7 border-b border-[#e6e8eb] pb-4">
      {TAB_CONFIG.map((tab) => {
        const isActive = tab.key === activeTab;
        const count = Number(stats[tab.key] ?? 0);

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange(tab.key)}
            className={`relative inline-flex items-center gap-2 text-lg font-medium transition ${
              isActive ? "text-[#ff6b00]" : "text-[#556079] hover:text-[#ff6b00]"
            }`}
          >
            <span>{tab.label}</span>
            {tab.key !== "all" && count > 0 ? (
              <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${tab.badgeClass ?? "bg-[#eef2f7] text-[#6b7280]"}`}>
                {count}
              </span>
            ) : null}
            {isActive ? <span className="absolute -bottom-4 left-0 h-0.5 w-full bg-[#ff6b00]" /> : null}
          </button>
        );
      })}
    </div>
  );
}
