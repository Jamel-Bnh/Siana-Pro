"use client";

import { useCallback, useEffect, useState } from "react";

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

export function useVerificationB3() {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected" | "unknown">("unknown");
  const [request, setRequest] = useState<PartnerRequestData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [statusResponse, requestResponse] = await Promise.all([
        apiClient.get<VerificationResponse>("/api/partner/verification-b3"),
        apiClient
          .get<PartnerRequestResponse>("/api/user/partner-request")
          .catch(() => apiClient.get<PartnerRequestResponse>("/api/user/partner-request/")),
      ]);

      const backendStatus = statusResponse.data.data?.status || "unknown";
      const partnerRequest = requestResponse.data.data ?? null;

      setRequest(partnerRequest);
      setStatus(partnerRequest?.verification_status || backendStatus);
    } catch (loadError) {
      setStatus("unknown");
      setRequest(null);
      setError(toErrorMessage(loadError, "Impossible de charger la verification B3."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    status,
    request,
    loading,
    error,
    reload: load,
  };
}
