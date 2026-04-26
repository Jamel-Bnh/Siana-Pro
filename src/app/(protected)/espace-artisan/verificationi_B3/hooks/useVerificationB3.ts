"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type { PartnerRequestData } from "@/types/partner-request";

type VerificationResponse = {
  status: string;
  data: {
    status?: "pending" | "approved" | "rejected";
  };
};

type PartnerRequestResponse = {
  status: string;
  data: PartnerRequestData | null;
};

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }
  return fallback;
}

export const verificationB3Keys = {
  all: ["verificationB3"] as const,
  detail: () => [...verificationB3Keys.all, "detail"] as const,
};

async function fetchVerificationB3() {
  const [statusResponse, requestResponse] = await Promise.all([
    apiClient.get<VerificationResponse>("/api/partner/verification-b3"),
    apiClient
      .get<PartnerRequestResponse>("/api/user/partner-request")
      .catch(() =>
        apiClient.get<PartnerRequestResponse>("/api/user/partner-request/"),
      ),
  ]);

  const backendStatus = statusResponse.data.data?.status ?? "unknown";
  const partnerRequest = requestResponse.data.data ?? null;

  return {
    request: partnerRequest,
    status: partnerRequest?.verification_status || backendStatus,
  } as {
    request: PartnerRequestData | null;
    status: "pending" | "approved" | "rejected" | "unknown";
  };
}

export function useVerificationB3() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: verificationB3Keys.detail(),
    queryFn: fetchVerificationB3,
  });

  const reload = () => {
    void queryClient.invalidateQueries({ queryKey: verificationB3Keys.all });
  };

  return {
    status: query.data?.status ?? "unknown",
    request: query.data?.request ?? null,
    loading: query.isLoading,
    error: query.isError
      ? toErrorMessage(query.error, "Impossible de charger la verification B3.")
      : null,
    reload,
  };
}
