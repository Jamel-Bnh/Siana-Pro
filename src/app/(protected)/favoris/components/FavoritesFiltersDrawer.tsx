import type { PublicCategory } from "@/types/public-services";
import type { FavoriteFilters } from "../hooks/useFavoris";

interface FavoritesFiltersDrawerProps {
  open: boolean;
  categories: PublicCategory[];
  filters: FavoriteFilters;
  onClose: () => void;
  onFiltersChange: (patch: Partial<FavoriteFilters>) => void;
  onClearAll: () => void;
}

const RATING_OPTIONS = [
  { value: "4", label: "4 etoiles et plus" },
  { value: "3", label: "3 etoiles et plus" },
];

export default function FavoritesFiltersDrawer({
  open,
  categories,
  filters,
  onClose,
  onFiltersChange,
  onClearAll,
}: FavoritesFiltersDrawerProps) {
  return (
    <div className={`fixed inset-0 z-50 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/45 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside className={`absolute right-0 top-0 h-full w-full max-w-[380px] overflow-y-auto bg-[#fffdf9] px-6 py-7 shadow-[-20px_0_60px_rgba(0,0,0,0.25)] transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="text-[24px] font-bold text-[#1f130f]">Filtres</p>
            <p className="text-sm text-[#9b7156]">Affinez vos favoris en temps reel.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#ead8c7] px-3 py-1.5 text-sm text-[#8f654b]"
          >
            Fermer
          </button>
        </div>

        <div className="space-y-7">
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9b7156]">Specialite</h3>
              <button
                type="button"
                onClick={onClearAll}
                className="text-sm font-medium text-[#ff6b00]"
              >
                Tout effacer
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const active = filters.categoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => onFiltersChange({
                      categoryId: active ? undefined : category.id,
                      page: 1,
                    })}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      active
                        ? "border-[#ff6b00] bg-[#fff1e8] text-[#ff6b00]"
                        : "border-[#ead8c7] bg-white text-[#614438]"
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b7156]">Note minimale</h3>
            <div className="space-y-2">
              {RATING_OPTIONS.map((option) => (
                <label key={option.value} className="flex items-center gap-3 text-sm text-[#3d2a22]">
                  <input
                    type="radio"
                    name="rating"
                    value={option.value}
                    checked={filters.minRating === option.value}
                    onChange={() => onFiltersChange({
                      minRating: filters.minRating === option.value ? undefined : option.value,
                      page: 1,
                    })}
                    className="h-4 w-4 accent-[#ff6b00]"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b7156]">Prix</h3>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice ?? ""}
                onChange={(event) => onFiltersChange({ minPrice: event.target.value, page: 1 })}
                className="rounded-2xl border border-[#ead8c7] bg-white px-4 py-3 text-sm text-[#3d2a22] outline-none focus:border-[#ff6b00]"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice ?? ""}
                onChange={(event) => onFiltersChange({ maxPrice: event.target.value, page: 1 })}
                className="rounded-2xl border border-[#ead8c7] bg-white px-4 py-3 text-sm text-[#3d2a22] outline-none focus:border-[#ff6b00]"
              />
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#9b7156]">Localisation</h3>
            <input
              type="text"
              placeholder="Ex: Tunis, Sousse..."
              value={filters.location ?? ""}
              onChange={(event) => onFiltersChange({ location: event.target.value, page: 1 })}
              className="w-full rounded-2xl border border-[#ead8c7] bg-white px-4 py-3 text-sm text-[#3d2a22] outline-none focus:border-[#ff6b00]"
            />
          </section>
        </div>
      </aside>
    </div>
  );
}
