import Panel from "@/components/ui/Panel";

export const metadata = {
  title: "Dashboard - Siana Pro",
  description: "Espace protégé utilisateur",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Panel
        title="Bienvenue dans votre dashboard"
        description="Cette page est protégée par middleware et layout serveur."
      />

      <Panel title="Route Guard" description="Si vous supprimez le cookie, l'accès sera bloqué.">
        <p className="text-sm text-gray-700">
          Cookie attendu: <code className="rounded bg-gray-100 px-1 py-0.5">auth_token</code>
        </p>
      </Panel>
    </div>
  );
}
