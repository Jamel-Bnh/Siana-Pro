import { fetchPublicCategories } from "@/lib/public-categories";
import { useQuery } from "@tanstack/react-query";

export function useFetchCategories() {
  const { data: categories, isLoading: catsLoading } = useQuery({
    queryKey: ["public", "categories"],
    queryFn: fetchCategories,
    staleTime: 5 * 60 * 1000,
  });
  return {
    categories: categories,
    loading: catsLoading,
  };
}
async function fetchCategories() {
  return fetchPublicCategories();
}
