import { AnimatePresence, motion } from "framer-motion";
import type { PublicCategory } from "@/types/public-services";
import type { ArtisanFilters } from "../hooks/useArtisans";
import FiltersSidebar from "./FiltersSidebar";

interface MobileFiltersSheetProps {
  open: boolean;
  categories: PublicCategory[];
  loading: boolean;
  filters: ArtisanFilters;
  onFiltersChange: (patch: Partial<ArtisanFilters>) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export default function MobileFiltersSheet({
  open,
  categories,
  loading,
  filters,
  onFiltersChange,
  onClearAll,
  onClose,
}: MobileFiltersSheetProps) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 xl:hidden"
            onClick={onClose}
          />

          <motion.aside
            key="sheet"
            initial={{ y: "100%", opacity: 0.98 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.98 }}
            transition={{ type: "spring", damping: 32, stiffness: 340 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[86vh] overflow-y-auto rounded-t-2xl bg-white p-3 shadow-2xl xl:hidden"
          >
            <div className="mb-2 flex justify-center">
              <div className="h-1 w-10 rounded-full bg-gray-200" />
            </div>
            <div className="mb-2 flex items-center justify-between px-1">
              <h2 className="text-sm font-semibold text-gray-900">Filtres</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-2 py-1 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
              >
                Fermer
              </button>
            </div>
            <FiltersSidebar
              categories={categories}
              loading={loading}
              filters={filters}
              onFiltersChange={onFiltersChange}
              onClearAll={onClearAll}
            />
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
