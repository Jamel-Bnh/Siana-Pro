import { useState, useEffect } from "react";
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

export function useArtisanLitiges() {
  const [data, setData] = useState<LitigeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLitiges = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get<{ status: string; data: LitigeData }>("/api/partner/litiges");
        setData(res.data.data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement des litiges");
      } finally {
        setLoading(false);
      }
    };

    fetchLitiges();
  }, []);

  return { data, loading, error };
}
