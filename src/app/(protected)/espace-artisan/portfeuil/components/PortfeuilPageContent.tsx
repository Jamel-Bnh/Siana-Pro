"use client";

import PortfeuilHeader from "./PortfeuilHeader";
import { useArtisanPortfeuil } from "../hooks/useArtisanPortfeuil";
import PortfeuilBalanceCards from "./PortfeuilBalanceCards";
import PortfeuilTransactionsTable from "./PortfeuilTransactionsTable";

export default function PortfeuilPageContent() {
  const { wallet, loading, error } = useArtisanPortfeuil();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[radial-gradient(circle_at_top,_#f7f9ff_0%,_#edf2fb_52%,_#e6ecf7_100%)] px-4 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="mb-5 sm:mb-6">
          <PortfeuilHeader />
        </div>

        {error ? (
          <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm">
            {error}
          </div>
        ) : null}

        <PortfeuilBalanceCards available={wallet.available} waiting={wallet.waiting} loading={loading} />
        <PortfeuilTransactionsTable transactions={wallet.transactions} loading={loading} />
      </div>
    </section>
  );
}
