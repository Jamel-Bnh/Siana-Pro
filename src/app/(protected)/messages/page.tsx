import Panel from "@/components/ui/Panel";

export const metadata = {
  title: "Messages - Siana Pro",
  description: "Messagerie utilisateur",
};

export default function MessagesPage() {
  return (
    <Panel
      title="Messages"
      description="Cette page accueillera vos conversations avec les artisans et vos notifications importantes."
      className="max-w-2xl"
    />
  );
}
