import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

export type LitigeMessage = {
  id: number;
  sender: "mediator" | "me";
  text: string;
  time: string;
};

export type LitigeTimelineStep = {
  id: number;
  step: string;
  date: string;
  status: "completed" | "current" | "pending";
};

export type LitigeData = {
  resolution_rate: number;
  active_litiges: {
    id: string;
    status: "EN COURS" | "OUVERT" | "RÉSOLU" | "RESOLU";
    status_color: "blue" | "yellow" | "green";
    title: string;
    client_name: string;
    last_message_time: string;
  }[];
  current_litige: {
    id: string;
    title: string;
    priority: string;
    opened_at: string;
    mediator: {
      name: string;
      role: string;
      status: string;
      avatar: string;
    };
    messages: LitigeMessage[];
    proofs: {
      count: number;
      images: { id: number; url: string }[];
      documents: { id: number; name: string; size: string; date: string }[];
    };
    timeline: LitigeTimelineStep[];
  };
};

const QUERY_KEY = ["artisan-litiges"] as const;

async function fetchLitiges(): Promise<LitigeData> {
  const res = await apiClient.get<{ status: string; data: LitigeData }>(
    "/api/partner/litiges",
  );
  return res.data.data;
}

export function useArtisanLitiges() {
  const {
    data = null,
    isLoading: loading,
    error: queryError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchLitiges,
  });

  return {
    data,
    loading,
    error: queryError
      ? ((queryError as Error).message ??
        "Erreur lors du chargement des litiges")
      : null,
  };
}
