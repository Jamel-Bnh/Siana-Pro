import type { PublicCategory } from "@/types/public-services";
import type { BecomePartnerFormState } from "../../hooks/useBecomePartner";

type UpdateField = <K extends keyof BecomePartnerFormState>(
  key: K,
  value: BecomePartnerFormState[K],
) => void;

type PublicInfoSectionProps = {
  categories: PublicCategory[];
  form: BecomePartnerFormState;
  updateField: UpdateField;
};

export default function PublicInfoSection({
  categories,
  form,
  updateField,
}: PublicInfoSectionProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#111a2d]">
          Informations publiques
        </h2>
        <p className="mt-1 text-sm text-[#667085]">
          Ces donnees alimenteront directement la fiche visible sur la page
          artisan.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#344054]">
            Categorie
          </span>
          <select
            value={form.categoryId}
            onChange={(event) => updateField("categoryId", event.target.value)}
            className="h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm text-[#101828]"
          >
            <option value="">Selectionnez une categorie</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#344054]">
            Tarif de base (TND)
          </span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.basePrice}
            onChange={(event) => updateField("basePrice", event.target.value)}
            className="h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm text-[#101828]"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#344054]">
            Annees d&apos;experience
          </span>
          <input
            type="number"
            min="0"
            value={form.experienceYears}
            onChange={(event) =>
              updateField("experienceYears", event.target.value)
            }
            className="h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm text-[#101828]"
          />
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-semibold text-[#344054]">
          Description
        </span>
        <textarea
          rows={5}
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
          className="w-full rounded-xl border border-[#d0d5dd] px-3 py-3 text-sm text-[#101828]"
          placeholder="Presentez vos services, votre zone d'intervention et votre facon de travailler."
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm font-semibold text-[#344054]">
          Tags competences
        </span>
        <input
          type="text"
          value={form.tags}
          onChange={(event) => updateField("tags", event.target.value)}
          placeholder="Ex: Depannage, Installation sanitaire, Debouchage"
          className="h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm text-[#101828]"
        />
      </label>
    </section>
  );
}
