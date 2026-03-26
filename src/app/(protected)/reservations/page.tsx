import Panel from "@/components/ui/Panel";

export const metadata = {
  title: "Mes reservations - Siana Pro",
  description: "Suivi de vos reservations",
};

export default function ReservationsPage() {
  return (
    <Panel
      title="Mes reservations"
      description="Retrouvez ici vos demandes en cours, vos prochains rendez-vous et l'historique de vos reservations."
      className="max-w-2xl"
    />
  );
}
