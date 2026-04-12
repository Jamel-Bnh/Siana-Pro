import { apiClient } from "@/lib/api-client";
import type { HelpCenterResponse } from "@/types/help-center";

type HelpCenterApiResponse = {
  status: string;
  data: HelpCenterResponse;
};

export async function fetchHelpCenterContent(): Promise<HelpCenterResponse> {
  const res = await apiClient.get<HelpCenterApiResponse>("/api/public/help-center");

  if (res.data.status !== "success" || !res.data.data) {
    throw new Error("Impossible de charger le centre d'aide.");
  }

  return res.data.data;
}