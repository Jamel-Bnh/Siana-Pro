import type { QuoteTabKey } from "../hooks/devis";

type QuoteTabsProps = {
  activeTab: QuoteTabKey;
  counts: {
    new: number;
    editing: number;
    eliminated: number;
  };
  onChange: (tab: QuoteTabKey) => void;
};

const tabLabels: Record<QuoteTabKey, string> = {
  new: "Nouveaux",
  editing: "A editer",
  eliminated: "Elimines",
};

export default function QuoteTabs({ activeTab, counts, onChange }: QuoteTabsProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-2xl bg-[#eef2fa] p-1.5">
      {(Object.keys(tabLabels) as QuoteTabKey[]).map((tab) => {
        const isActive = tab === activeTab;
        const count = counts[tab];

        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={[
              "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
              isActive
                ? "bg-white text-[#1d4ed8] shadow-[0_2px_8px_rgba(16,24,40,0.08)]"
                : "text-[#6b7280] hover:text-[#334155]",
            ].join(" ")}
          >
            {`${tabLabels[tab]} (${count})`}
          </button>
        );
      })}
    </div>
  );
}
