import { apiClient } from "@/lib/api-client";
import type { ApiListResponse, PublicCategory } from "@/types/public-services";

export async function fetchPublicCategories(): Promise<PublicCategory[]> {
  const res = await apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category");
  const { data, status } = res.data;

  return status === "success" && Array.isArray(data) ? data : [];
}