"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";

import type {
  CategoriesResponse,
  PartnerPricingItem,
  PartnerPricingResponse,
  PartnerProfileResponse,
  ServiceFormState,
} from "../types";

const INITIAL_FORM: ServiceFormState = {
  categoryId: "",
  basePrice: "",
  description: "",
  isActive: true,
  hourlyRate: "",
  m2Rate: "",
  quoteEnabled: false,
  quoteText: "",
  zones: [],
  newZone: "",
};

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

function toUniqueStrings(values: string[]) {
  return values
    .map((value) => value.trim())
    .filter((value, index, arr) => value.length > 0 && arr.indexOf(value) === index);
}

function findPricingByType(pricing: PartnerPricingItem[], type: PartnerPricingItem["type"]) {
  return pricing.find((row) => row.type === type);
}

export function usePartnerServices() {
  const [categories, setCategories] = useState<CategoriesResponse["data"]>([]);
  const [form, setForm] = useState<ServiceFormState>(INITIAL_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const [categoriesResult, profileResult, pricingResult] = await Promise.allSettled([
      apiClient.get<CategoriesResponse>("/api/public/category"),
      apiClient.get<PartnerProfileResponse>("/api/partner/artisan-profile"),
      apiClient.get<PartnerPricingResponse>("/api/partner/pricing"),
    ]);

    if (categoriesResult.status === "fulfilled") {
      setCategories(categoriesResult.value.data.data ?? []);
    } else {
      setCategories([]);
    }

    const nextForm: ServiceFormState = { ...INITIAL_FORM };

    if (profileResult.status === "fulfilled") {
      const profile = profileResult.value.data.data;
      nextForm.categoryId = profile?.category_id ? String(profile.category_id) : "";
      nextForm.basePrice = profile?.base_price ? String(profile.base_price) : "";
      nextForm.description = profile?.description || "";
      nextForm.isActive = (profile?.status || "active") === "active";
      nextForm.zones = toUniqueStrings(profile?.tags || []);
    }

    if (pricingResult.status === "fulfilled") {
      const pricing = pricingResult.value.data.data ?? [];
      const hourly = findPricingByType(pricing, "hour");
      const perM2 = findPricingByType(pricing, "m2");
      const quote = findPricingByType(pricing, "quote");

      nextForm.hourlyRate = hourly?.amount ? String(hourly.amount) : "";
      nextForm.m2Rate = perM2?.amount ? String(perM2.amount) : "";
      nextForm.quoteEnabled = Boolean(quote);
      nextForm.quoteText = quote?.description || "";
    }

    if (profileResult.status === "rejected") {
      setError("Aucun profil artisan trouve. Remplissez le formulaire et enregistrez.");
    }

    setForm(nextForm);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const updateField = useCallback(<K extends keyof ServiceFormState>(key: K, value: ServiceFormState[K]) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  }, []);

  const addZone = useCallback(() => {
    setForm((previous) => {
      const zone = previous.newZone.trim();
      if (!zone) {
        return previous;
      }

      return {
        ...previous,
        zones: toUniqueStrings([...previous.zones, zone]),
        newZone: "",
      };
    });
  }, []);

  const removeZone = useCallback((zoneToRemove: string) => {
    setForm((previous) => ({
      ...previous,
      zones: previous.zones.filter((zone) => zone !== zoneToRemove),
    }));
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    setError(null);
    setFeedback(null);

    try {
      const categoryId = Number.parseInt(form.categoryId, 10);
      const basePrice = Number.parseFloat(form.basePrice);
      const hourlyRate = Number.parseFloat(form.hourlyRate || "0");
      const m2Rate = Number.parseFloat(form.m2Rate || "0");

      if (!Number.isFinite(categoryId) || categoryId <= 0) {
        throw new Error("Choisissez une categorie.");
      }

      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        throw new Error("Le tarif de base doit etre superieur a 0.");
      }

      await apiClient.put<PartnerProfileResponse>("/api/partner/artisan-profile", {
        body: {
          category_id: categoryId,
          base_price: basePrice,
          description: form.description.trim(),
          tags: form.zones,
          status: form.isActive ? "active" : "inactive",
          portfolio_images: [],
          cover_image: "",
        },
      });

      const pricingPayload: PartnerPricingItem[] = [];

      if (Number.isFinite(hourlyRate) && hourlyRate > 0) {
        pricingPayload.push({
          type: "hour",
          amount: hourlyRate,
          description: "Tarif horaire",
        });
      }

      if (Number.isFinite(m2Rate) && m2Rate > 0) {
        pricingPayload.push({
          type: "m2",
          amount: m2Rate,
          description: "Tarif par m2",
        });
      }

      if (form.quoteEnabled) {
        pricingPayload.push({
          type: "quote",
          amount: 0,
          description: form.quoteText.trim() || "Devis personnalise",
        });
      }

      if (pricingPayload.length === 0) {
        pricingPayload.push({
          type: "hour",
          amount: basePrice,
          description: "Tarif horaire",
        });
      }

      await apiClient.put<PartnerPricingResponse>("/api/partner/pricing", {
        body: pricingPayload as unknown as Record<string, unknown>,
      });

      setFeedback("Services enregistres avec succes.");
      await load();
    } catch (saveError) {
      setError(getErrorMessage(saveError, "Impossible d'enregistrer les services."));
    } finally {
      setSaving(false);
    }
  }, [form, load]);

  const hourlyAmount = useMemo(() => Number(form.hourlyRate || form.basePrice || 0), [form.hourlyRate, form.basePrice]);

  return {
    categories,
    form,
    loading,
    saving,
    error,
    feedback,
    hourlyAmount,
    updateField,
    addZone,
    removeZone,
    save,
    reload: load,
  };
}
