import Panel from "@/components/ui/Panel";

export const metadata = {
  title: "Mes favoris - Siana Pro",
  description: "Vos artisans et services favoris",
};

export default function FavorisPage() {
  return (
    <Panel
      title="Mes favoris"
      description="Gardez sous la main les artisans et services que vous souhaitez retrouver rapidement."
      className="max-w-2xl"
    />
  );
}
