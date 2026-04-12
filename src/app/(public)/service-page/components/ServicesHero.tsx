import { Search } from "lucide-react";

type ServicesHeroProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
};

export default function ServicesHero({ searchValue, onSearchChange }: ServicesHeroProps) {
  return (
    <section className="border-b border-[#DCE3EE] pb-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A]">
            Nos Services Professionnels
          </h1>
          <p className="mt-3 text-lg text-[#64748B]">
            Decouvrez notre catalogue complet de services a domicile en Tunisie :
            plomberie, chauffage, climatisation, peinture, menuiserie, toiture et plus.
            Des experts verifies pour chaque intervention.
          </p>
        </div>

        <div className="w-full max-w-97.5">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
            <input
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Rechercher un service..."
              className="h-14 w-full rounded-xl border border-[#D0D5DD] bg-white pl-12 pr-4 text-sm text-[#344054] outline-none transition focus:border-[#98A2B3]"
              type="text"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
