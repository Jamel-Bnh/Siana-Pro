import Panel from "@/components/ui/Panel";

export const metadata = {
  title: "Profil - Siana Pro",
  description: "Profil utilisateur",
};

export default function ProfilPage() {
  return (
    <Panel
      title="Profil"
      description="Consultez ici vos informations personnelles, votre avatar et les details de votre compte."
      className="max-w-2xl"
    />
  );
}
