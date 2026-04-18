"use client";

import PortfeuilHeader from "./PortfeuilHeader";
import { useArtisanPortfeuil } from "../hooks/useArtisanPortfeuil";
import PortfeuilBalanceCards from "./PortfeuilBalanceCards";
import PortfeuilTransactionsTable from "./PortfeuilTransactionsTable";

// La page principale du portefeuille pour voir ses revenus
// C est comme une boite qui rassemble le titre, l argent disponible et la table des achats
export default function PortfeuilPageContent() {
  const { wallet, loading, error } = useArtisanPortfeuil();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1200px] rounded-[28px] bg-[#f4f7fd] p-6">
        {/* 1. L en-tete qui dit Mon portefeuille */}
        <PortfeuilHeader />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        {/* 2. Les cartes qui montrent combien d argent on a */}
        <PortfeuilBalanceCards available={wallet.available} waiting={wallet.waiting} loading={loading} />
        {/* 3. Le tableau des dernieres transactions */}
        <PortfeuilTransactionsTable transactions={wallet.transactions} loading={loading} />
      </div>
    </section>
  );
}
