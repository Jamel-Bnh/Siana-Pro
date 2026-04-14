import { apiClient } from "@/lib/api-client";
import type { ReferralDashboard } from "@/types/referrals";

type ReferralDashboardApiResponse = {
  status: string;
  data: ReferralDashboard;
};

export async function fetchReferralDashboard(): Promise<ReferralDashboard> {
  const res = await apiClient.get<ReferralDashboardApiResponse>(
    "/api/user/referrals",
  );

  if (res.data.status !== "success" || !res.data.data) {
    throw new Error("Impossible de charger vos parrainages.");
  }

  return res.data.data;
}
