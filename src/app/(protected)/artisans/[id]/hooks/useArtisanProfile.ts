"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { isFavoriteAuthError, redirectToLoginWithReturn } from "@/lib/favorite-artisans";
import type { PublicArtisan } from "@/types/public-services";

type SingleResponse<T> = {
  status: string;
  data: T;
};

type ListResponse<T> = {
  status: string;
  data: T[];
};

type ViewerProfile = {
  id: number;
  username: string;
  names: string;
  address?: string;
};

type ProfileResponse = {
  status: string;
  user: ViewerProfile;
};

export type ArtisanPricing = {
  id: number;
  partner_id: number;
  type: string;
  amount: number;
  description: string;
};

export type ArtisanReview = {
  id: string;
  partner_id: number;
  client_id: number;
  rating: number;
  comment?: string;
  status: string;
  created_at: number;
  client?: {
    id: number;
    username: string;
  };
};

export function useArtisanProfile(artisanId: number | null) {
  const router = useRouter();
  const [artisan, setArtisan] = useState<PublicArtisan | null>(null);
  const [pricing, setPricing] = useState<ArtisanPricing[]>([]);
  const [reviews, setReviews] = useState<ArtisanReview[]>([]);
  const [viewer, setViewer] = useState<ViewerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bookingBusy, setBookingBusy] = useState(false);
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);

  const [selectedDate, setSelectedDate] = useState(() => {
    const now = new Date();
    return now.toISOString().slice(0, 10);
  });
  const [selectedSlot, setSelectedSlot] = useState("09:00");

  useEffect(() => {
    if (!artisanId || artisanId <= 0) {
      setLoading(false);
      setError("ID artisan invalide.");
      return;
    }

    let mounted = true;
    setLoading(true);
    setError(null);

    void Promise.allSettled([
      apiClient.get<SingleResponse<PublicArtisan>>(`/api/public/artisans/${artisanId}`),
      apiClient.get<ListResponse<ArtisanPricing>>(`/api/public/artisans/${artisanId}/pricing`),
      apiClient.get<ListResponse<ArtisanReview>>(`/api/public/reviews/artisan/${artisanId}`),
      apiClient.get<ProfileResponse>("/api/user/"),
    ])
      .then((results) => {
        if (!mounted) return;

        const [artisanRes, pricingRes, reviewsRes, viewerRes] = results;

        if (artisanRes.status === "fulfilled") {
          setArtisan(artisanRes.value.data.data);
        } else {
          setArtisan(null);
          setError("Impossible de charger ce profil artisan.");
        }

        if (pricingRes.status === "fulfilled") {
          setPricing(pricingRes.value.data.data ?? []);
        } else {
          setPricing([]);
        }

        if (reviewsRes.status === "fulfilled") {
          setReviews(reviewsRes.value.data.data ?? []);
        } else {
          setReviews([]);
        }

        if (viewerRes.status === "fulfilled") {
          setViewer(viewerRes.value.data.user);
        } else {
          setViewer(null);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [artisanId]);

  const effectiveBasePrice = useMemo(() => {
    if (artisan?.base_price && artisan.base_price > 0) {
      return artisan.base_price;
    }

    const firstPositive = pricing.find((row) => Number(row.amount) > 0);
    return firstPositive ? Number(firstPositive.amount) : 0;
  }, [artisan?.base_price, pricing]);

  const requestQuote = useCallback(async () => {
    if (!artisan) return;

    if (!viewer) {
      redirectToLoginWithReturn();
      return;
    }

    const amount = Number(effectiveBasePrice);
    if (!Number.isFinite(amount) || amount <= 0) {
      setBookingMessage("Impossible d'envoyer la demande: tarif indisponible.");
      return;
    }

    if (!selectedDate || !selectedSlot) {
      setBookingMessage("Veuillez choisir une date et un creneau.");
      return;
    }

    const scheduledIso = `${selectedDate}T${selectedSlot}:00`;
    const scheduledAt = Math.floor(new Date(scheduledIso).getTime() / 1000);
    if (!Number.isFinite(scheduledAt) || scheduledAt <= 0) {
      setBookingMessage("Date ou creneau invalide.");
      return;
    }

    setBookingBusy(true);
    setBookingMessage(null);

    try {
      await apiClient.post("/api/orders/", {
        body: {
          partner_id: artisan.id,
          service_id: Number(artisan.service_id ?? 0),
          address: viewer.address?.trim() || "Adresse a confirmer",
          notes: `Demande de devis depuis le profil artisan (${selectedDate} ${selectedSlot}).`,
          geo_location: "",
          scheduled_at: scheduledAt,
          total_price: amount,
        },
      });

      setBookingMessage("Demande envoyee avec succes. Redirection en cours...");
      // Navigate to dashboard reservations page to show the new booking
      setTimeout(() => {
        router.push("/espace-client/reservations");
      }, 1500);
    } catch (error) {
      if (isFavoriteAuthError(error)) {
        redirectToLoginWithReturn();
        return;
      }

      const message =
        error && typeof error === "object" && "message" in error
          ? String((error as { message?: unknown }).message || "")
          : "";
      setBookingMessage(message || "Echec de l'envoi. Veuillez reessayer.");
    } finally {
      setBookingBusy(false);
    }
  }, [artisan, effectiveBasePrice, selectedDate, selectedSlot, viewer, router]);

  return {
    artisan,
    pricing,
    reviews,
    viewer,
    loading,
    error,
    selectedDate,
    selectedSlot,
    setSelectedDate,
    setSelectedSlot,
    effectiveBasePrice,
    bookingBusy,
    bookingMessage,
    requestQuote,
  };
}
