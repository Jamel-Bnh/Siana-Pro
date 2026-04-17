"use client";

import { useCallback, useEffect, useState } from "react";

import { apiClient } from "@/lib/api-client";

type VerificationResponse = {
  status: string;
  data: {
    status?: "pending" | "approved" | "rejected";
  };
};

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useVerificationB3() {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected" | "unknown">("unknown");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<VerificationResponse>("/api/partner/verification-b3");
      setStatus(response.data.data?.status || "unknown");
    } catch (loadError) {
      setStatus("unknown");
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
    loading,
    error,
    reload: load,
  };
}
