"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { apiClient } from "@/lib/api-client";
import {
  isFavoriteAuthError,
  redirectToLoginWithReturn,
} from "@/lib/favorite-artisans";
import type { PublicArtisan } from "@/types/public-services";

type SingleResponse<T> = {
  status: string;
  data: T;
};

type ListResponse<T> = {
  status: string;
  data: T[];
};

type UploadImagesResponse = {
  status: string;
  data?: {
    urls?: string[];
  };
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

export type BookingMode = "reservation" | "quote";

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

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

  const [bookingMode, setBookingMode] = useState<BookingMode>("reservation");
  const [selectedDate, setSelectedDate] = useState(() => {
    const now = new Date();
    return now.toISOString().slice(0, 10);
  });
  const [selectedSlot, setSelectedSlot] = useState("09:00");
  const [address, setAddress] = useState("");
  const [reservationNotes, setReservationNotes] = useState("");
  const [quoteDescription, setQuoteDescription] = useState("");
  const [quoteBudget, setQuoteBudget] = useState("");
  const [quoteFiles, setQuoteFiles] = useState<File[]>([]);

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
          const nextViewer = viewerRes.value.data.user;
          setViewer(nextViewer);
          setAddress(nextViewer.address?.trim() || "");
        } else {
          setViewer(null);
          setAddress("");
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

  const resolvedServiceLabel = useMemo(() => {
    return artisan?.specialty?.trim() || "Service";
  }, [artisan?.specialty]);

  const scheduledAt = useMemo(() => {
    if (!selectedDate || !selectedSlot) {
      return 0;
    }

    return Math.floor(new Date(`${selectedDate}T${selectedSlot}:00`).getTime() / 1000);
  }, [selectedDate, selectedSlot]);

  const submitReservation = useCallback(async () => {
    if (!artisan) {
      return;
    }

    if (!viewer) {
      redirectToLoginWithReturn();
      return;
    }

    const amount = Number(effectiveBasePrice);
    if (!Number.isFinite(amount) || amount <= 0) {
      setBookingMessage("Le tarif n'est pas disponible pour cette reservation.");
      return;
    }

    if (!address.trim()) {
      setBookingMessage("Veuillez renseigner l'adresse d'intervention.");
      return;
    }

    if (!Number.isFinite(scheduledAt) || scheduledAt <= 0) {
      setBookingMessage("Veuillez choisir une date et un creneau valides.");
      return;
    }

    setBookingBusy(true);
    setBookingMessage(null);

    try {
      await apiClient.post("/api/orders/", {
        body: {
          partner_id: artisan.id,
          service_id: Number(artisan.service_id ?? 0),
          service_label: resolvedServiceLabel,
          flow_type: "reservation",
          address: address.trim(),
          notes: reservationNotes.trim(),
          geo_location: "",
          scheduled_at: scheduledAt,
          total_price: amount,
        },
      });

      setBookingMessage("Reservation creee avec succes. Redirection en cours...");
      window.setTimeout(() => {
        router.push("/espace-client/reservations");
      }, 1200);
    } catch (submitError) {
      if (isFavoriteAuthError(submitError)) {
        redirectToLoginWithReturn();
        return;
      }

      setBookingMessage(getErrorMessage(submitError, "Echec de la reservation."));
    } finally {
      setBookingBusy(false);
    }
  }, [
    address,
    artisan,
    effectiveBasePrice,
    reservationNotes,
    resolvedServiceLabel,
    router,
    scheduledAt,
    viewer,
  ]);

  const submitQuote = useCallback(async () => {
    if (!artisan) {
      return;
    }

    if (!viewer) {
      redirectToLoginWithReturn();
      return;
    }

    if (!address.trim()) {
      setBookingMessage("Veuillez renseigner l'adresse du besoin.");
      return;
    }

    if (!quoteDescription.trim()) {
      setBookingMessage("Decrivez clairement votre besoin pour recevoir un devis.");
      return;
    }

    setBookingBusy(true);
    setBookingMessage(null);

    try {
      let uploadedUrls: string[] = [];
      if (quoteFiles.length > 0) {
        const formData = new FormData();
        quoteFiles.forEach((file) => formData.append("images", file));

        const uploadResponse = await apiClient.post<UploadImagesResponse>("/api/upload/images", {
          body: formData,
        });

        uploadedUrls = uploadResponse.data.data?.urls ?? [];
      }

      await apiClient.post("/api/orders/", {
        body: {
          partner_id: artisan.id,
          service_id: Number(artisan.service_id ?? 0),
          service_label: resolvedServiceLabel,
          flow_type: "quote",
          address: address.trim(),
          notes: quoteDescription.trim(),
          geo_location: "",
          scheduled_at: Number.isFinite(scheduledAt) ? scheduledAt : 0,
          requested_budget: Number(quoteBudget || 0),
          quote_images: uploadedUrls,
        },
      });

      setBookingMessage("Demande de devis envoyee. Vous la retrouverez dans vos reservations.");
      window.setTimeout(() => {
        router.push("/espace-client/reservations");
      }, 1200);
    } catch (submitError) {
      if (isFavoriteAuthError(submitError)) {
        redirectToLoginWithReturn();
        return;
      }

      setBookingMessage(getErrorMessage(submitError, "Echec de l'envoi du devis."));
    } finally {
      setBookingBusy(false);
    }
  }, [
    address,
    artisan,
    quoteBudget,
    quoteDescription,
    quoteFiles,
    resolvedServiceLabel,
    router,
    scheduledAt,
    viewer,
  ]);

  const submitBooking = useCallback(async () => {
    if (bookingMode === "quote") {
      await submitQuote();
      return;
    }

    await submitReservation();
  }, [bookingMode, submitQuote, submitReservation]);

  return {
    artisan,
    pricing,
    reviews,
    viewer,
    loading,
    error,
    bookingMode,
    setBookingMode,
    selectedDate,
    selectedSlot,
    address,
    reservationNotes,
    quoteDescription,
    quoteBudget,
    quoteFiles,
    setSelectedDate,
    setSelectedSlot,
    setAddress,
    setReservationNotes,
    setQuoteDescription,
    setQuoteBudget,
    setQuoteFiles,
    effectiveBasePrice,
    bookingBusy,
    bookingMessage,
    submitBooking,
  };
}
