"use client";

import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";
import type { PublicArtisan } from "@/types/public-services";
import type {
  KonnectPaymentSessionResponse,
  ReservationInvoice,
  ReservationOrder,
} from "@/types/orders";

interface SingleResponse<T> {
  status: string;
  data: T;
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useReservationDetails(reservationId: number | null) {
  const [reservation, setReservation] = useState<ReservationOrder | null>(null);
  const [artisan, setArtisan] = useState<PublicArtisan | null>(null);
  const [invoice, setInvoice] = useState<ReservationInvoice | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!reservationId || reservationId <= 0) {
      setReservation(null);
      setArtisan(null);
      setLoading(false);
      setError("Réservation introuvable.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const reservationResponse = await apiClient.get<SingleResponse<ReservationOrder>>(`/api/orders/${reservationId}`);
      const currentReservation = reservationResponse.data.data;
      setReservation(currentReservation);

      if (currentReservation.partner_id) {
        try {
          const artisanResponse = await apiClient.get<SingleResponse<PublicArtisan>>(
            `/api/public/artisans/${currentReservation.partner_id}`,
          );
          setArtisan(artisanResponse.data.data);
        } catch {
          setArtisan(null);
        }
      } else {
        setArtisan(null);
      }

      if (currentReservation.payment_status === "paid") {
        try {
          const invoiceResponse = await apiClient.get<SingleResponse<ReservationInvoice>>(
            `/api/orders/${reservationId}/invoice`,
          );
          setInvoice(invoiceResponse.data.data);
        } catch {
          setInvoice(null);
        }
      } else {
        setInvoice(null);
      }
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Impossible de charger les détails de la réservation."));
      setReservation(null);
      setArtisan(null);
      setInvoice(null);
    } finally {
      setLoading(false);
    }
  }, [reservationId]);

  useEffect(() => {
    void load();
  }, [load]);

  const cancelReservation = useCallback(async () => {
    if (!reservationId) {
      return;
    }

    setBusy(true);
    try {
      await apiClient.put(`/api/orders/${reservationId}/cancel`, { body: {} });
      await load();
    } catch (actionError) {
      throw new Error(getErrorMessage(actionError, "Impossible d'annuler cette réservation."));
    } finally {
      setBusy(false);
    }
  }, [load, reservationId]);

  const payReservation = useCallback(async () => {
    if (!reservationId) {
      return;
    }

    setBusy(true);
    try {
      const response = await apiClient.post<KonnectPaymentSessionResponse>(
        `/api/orders/${reservationId}/konnect/init`,
        {
          body: {},
        },
      );

      const payUrl = response.data.data?.pay_url;
      if (payUrl) {
        window.location.assign(payUrl);
        return;
      }

      await load();
    } catch (actionError) {
      throw new Error(getErrorMessage(actionError, "Impossible de démarrer le paiement Konnect."));
    } finally {
      setBusy(false);
    }
  }, [load, reservationId]);

  const rebookReservation = useCallback(async () => {
    if (!reservationId) {
      return;
    }

    setBusy(true);
    try {
      await apiClient.post(`/api/orders/${reservationId}/rebook`, {
        body: {},
      });
      await load();
    } catch (actionError) {
      throw new Error(getErrorMessage(actionError, "Impossible de réserver à nouveau."));
    } finally {
      setBusy(false);
    }
  }, [load, reservationId]);

  return {
    reservation,
    artisan,
    invoice,
    loading,
    error,
    busy,
    cancelReservation,
    payReservation,
    rebookReservation,
    reload: load,
  };
}
