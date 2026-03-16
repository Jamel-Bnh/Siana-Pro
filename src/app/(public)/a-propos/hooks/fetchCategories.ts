import { apiClient } from "@/lib/api-client";
import { ApiListResponse, PublicCategory } from "@/types/public-services";
import { useQuery } from "@tanstack/react-query";

async function fetchCategories(): Promise<PublicCategory[]> {
  const res = await apiClient.get<ApiListResponse<PublicCategory>>(
    "/api/public/category"
  );
  const { data, status } = res.data;
  return status === "success" && data?.length ? data : [];
}

export function useFetchCategories() {
  const { data: categories, isLoading: loading } = useQuery({
    queryKey: ["public", "categories"],
    queryFn: fetchCategories,
    staleTime: 5 * 60 * 1000,
  });
  return {
    categories: categories ?? [],
    loading,
  };
}