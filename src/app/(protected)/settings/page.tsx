import Panel from "@/components/ui/Panel";

export const metadata = {
  title: "Settings - Siana Pro",
  description: "Paramètres du compte",
};

export default function SettingsPage() {
  return (
    <Panel
      title="Settings"
      description="Exemple de seconde route protégée."
      className="max-w-2xl"
    />
  );
}
