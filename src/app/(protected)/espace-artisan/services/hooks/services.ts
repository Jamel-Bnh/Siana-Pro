"use client";

import { useCallback, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";

import type {
  CategoriesResponse,
  PartnerMeResponse,
  PartnerPricingItem,
  PartnerPricingResponse,
  PartnerArtisanProfile,
  PartnerProfileResponse,
  ServiceFormState,
} from "../types";

// ─── Query keys ──────────────────────────────────────────────────────────────

export const partnerServiceKeys = {
  all: ["partnerServices"] as const,
  categories: () => [...partnerServiceKeys.all, "categories"] as const,
  profile: () => [...partnerServiceKeys.all, "profile"] as const,
  pricing: () => [...partnerServiceKeys.all, "pricing"] as const,
  me: () => [...partnerServiceKeys.all, "me"] as const,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

const INITIAL_FORM: ServiceFormState = {
  categoryId: "",
  basePrice: "",
  description: "",
  isActive: true,
  hourlyRate: "",
  m2Rate: "",
  quoteEnabled: false,
  quoteText: "",
  skills: [],
  zones: [],
  newZone: "",
  locationAddress: "",
  locationLabel: "",
};

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }
  return fallback;
}

function toUniqueStrings(values: string[]) {
  return values
    .map((v) => v.trim())
    .filter((v, i, arr) => v.length > 0 && arr.indexOf(v) === i);
}

function normalizeTextKey(value: string) {
  return value.trim().toLowerCase();
}

function toUniqueSkills(values: string[]) {
  const seen = new Set<string>();
  return values
    .map((v) => v.trim())
    .filter((v) => {
      if (!v) return false;
      const key = normalizeTextKey(v);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((name) => ({ name, enabled: true }));
}

function findPricingByType(
  pricing: PartnerPricingItem[],
  type: PartnerPricingItem["type"],
) {
  return pricing.find((row) => row.type === type);
}

// ─── Derived form builder ─────────────────────────────────────────────────────

function buildForm(
  profile: PartnerArtisanProfile | undefined,
  pricing: PartnerPricingItem[] | undefined,
  me: PartnerMeResponse["user"] | undefined,
  categories: CategoriesResponse["data"],
): ServiceFormState {
  const nextForm: ServiceFormState = { ...INITIAL_FORM };

  if (profile) {
    nextForm.categoryId = profile.category_id
      ? String(profile.category_id)
      : "";
    nextForm.basePrice = profile.base_price ? String(profile.base_price) : "";
    nextForm.description = profile.description || "";
    nextForm.isActive = (profile.status || "active") === "active";
    nextForm.skills = toUniqueSkills(profile.tags || []);
    nextForm.zones = toUniqueStrings(profile.intervention_zones || []);
  }

  if (pricing) {
    const hourly = findPricingByType(pricing, "hour");
    const perM2 = findPricingByType(pricing, "m2");
    const quote = findPricingByType(pricing, "quote");

    nextForm.hourlyRate = hourly?.amount ? String(hourly.amount) : "";
    nextForm.m2Rate = perM2?.amount ? String(perM2.amount) : "";
    nextForm.quoteEnabled = Boolean(quote);
    nextForm.quoteText = quote?.description || "";
  }

  if (me) {
    const delegationName = me.delegation?.name?.trim() || "";
    const districtName = me.delegation?.district?.name?.trim() || "";
    const locationLabel = [delegationName, districtName]
      .filter(Boolean)
      .join(", ");
    const locationAddress = (me.address || "").trim();

    nextForm.locationLabel = locationLabel;
    nextForm.locationAddress = locationAddress || locationLabel;

    if (nextForm.zones.length === 0) {
      nextForm.zones = toUniqueStrings([delegationName, districtName]);
    }
  }

  if (nextForm.skills.length === 0) {
    const fallback = categories.slice(0, 3).map((c) => c.name);
    nextForm.skills = toUniqueSkills(
      fallback.length > 0
        ? fallback
        : ["Plomberie", "Chauffage", "Electricite"],
    );
  }

  return nextForm;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function usePartnerServices() {
  const queryClient = useQueryClient();

  // Local form state — initialised from server data once queries settle
  const [form, setForm] = useState<ServiceFormState>(INITIAL_FORM);
  const [formInitialised, setFormInitialised] = useState(false);

  // ── Queries ────────────────────────────────────────────────────────────────

  const categoriesQuery = useQuery({
    queryKey: partnerServiceKeys.categories(),
    queryFn: () => apiClient.get<CategoriesResponse>("/api/public/category"),
    select: (res) => res.data.data ?? [],
    staleTime: 5 * 60 * 1000, // categories rarely change
  });

  const profileQuery = useQuery({
    queryKey: partnerServiceKeys.profile(),
    queryFn: () =>
      apiClient.get<PartnerProfileResponse>("/api/partner/artisan-profile"),
    select: (res) => res.data.data ?? null,
  });

  const pricingQuery = useQuery({
    queryKey: partnerServiceKeys.pricing(),
    queryFn: () =>
      apiClient.get<PartnerPricingResponse>("/api/partner/pricing"),
    select: (res) => res.data.data ?? [],
  });

  const meQuery = useQuery({
    queryKey: partnerServiceKeys.me(),
    queryFn: () => apiClient.get<PartnerMeResponse>("/api/user/"),
    select: (res) => res.data.user,
  });

  const loading =
    categoriesQuery.isLoading ||
    profileQuery.isLoading ||
    pricingQuery.isLoading ||
    meQuery.isLoading;

  // Initialise local form state once all queries have loaded (runs once)
  const allLoaded =
    categoriesQuery.isSuccess &&
    (profileQuery.isSuccess || profileQuery.isError) &&
    pricingQuery.isSuccess &&
    meQuery.isSuccess;

  if (allLoaded && !formInitialised) {
    const initialised = buildForm(
      profileQuery.data ?? undefined,
      pricingQuery.data,
      meQuery.data,
      categoriesQuery.data ?? [],
    );
    setForm(initialised);
    setFormInitialised(true);
  }

  // ── Mutation ───────────────────────────────────────────────────────────────

  const saveMutation = useMutation({
    mutationFn: async (currentForm: ServiceFormState) => {
      const categories = categoriesQuery.data ?? [];
      const existingProfile = profileQuery.data ?? null;

      const activeSkills = toUniqueStrings(
        currentForm.skills.filter((s) => s.enabled).map((s) => s.name),
      );

      if (activeSkills.length === 0) {
        throw new Error("Ajoutez au moins une competence active.");
      }

      const requestedCategoryId = Number.parseInt(currentForm.categoryId, 10);
      const inferredCategoryId = categories.find(
        (c) => normalizeTextKey(c.name) === normalizeTextKey(activeSkills[0]),
      )?.id;
      const categoryId =
        Number.isFinite(requestedCategoryId) && requestedCategoryId > 0
          ? requestedCategoryId
          : inferredCategoryId || categories[0]?.id || 0;

      if (!Number.isFinite(categoryId) || categoryId <= 0) {
        throw new Error("Choisissez une categorie.");
      }

      let basePrice = Number.parseFloat(currentForm.basePrice);
      const hourlyRate = Number.parseFloat(currentForm.hourlyRate || "0");
      const m2Rate = Number.parseFloat(currentForm.m2Rate || "0");

      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        basePrice =
          Number.isFinite(hourlyRate) && hourlyRate > 0 ? hourlyRate : 45;
      }

      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        throw new Error("Le tarif de base doit etre superieur a 0.");
      }

      const safeDescription =
        currentForm.description.trim() ||
        existingProfile?.description ||
        "Services artisan";

      await apiClient.put<PartnerProfileResponse>(
        "/api/partner/artisan-profile",
        {
          body: {
            category_id: categoryId,
            base_price: basePrice,
            description: safeDescription,
            tags: activeSkills,
            intervention_zones: toUniqueStrings(currentForm.zones),
            status: currentForm.isActive ? "active" : "inactive",
            portfolio_images: existingProfile?.portfolio_images || [],
            cover_image: existingProfile?.cover_image || "",
          },
        },
      );

      const locationAddress =
        currentForm.locationAddress.trim() || currentForm.locationLabel.trim();
      if (locationAddress) {
        await apiClient.patch<PartnerMeResponse>("/api/user/", {
          body: { address: locationAddress },
        });
      }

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
      if (currentForm.quoteEnabled) {
        pricingPayload.push({
          type: "quote",
          amount: 0,
          description: currentForm.quoteText.trim() || "Devis personnalise",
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
    },

    onSuccess: () => {
      // Invalidate so all queries re-fetch fresh data
      void queryClient.invalidateQueries({ queryKey: partnerServiceKeys.all });
      setFormInitialised(false); // allow form to re-sync on next load
    },
  });

  // ── Form helpers ───────────────────────────────────────────────────────────

  const updateField = useCallback(
    <K extends keyof ServiceFormState>(key: K, value: ServiceFormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const addSkill = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    setForm((prev) => {
      const exists = prev.skills.some(
        (s) => normalizeTextKey(s.name) === normalizeTextKey(trimmed),
      );
      if (exists) return prev;
      return {
        ...prev,
        skills: [...prev.skills, { name: trimmed, enabled: true }],
      };
    });
  }, []);

  const toggleSkill = useCallback((name: string) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        normalizeTextKey(s.name) === normalizeTextKey(name)
          ? { ...s, enabled: !s.enabled }
          : s,
      ),
    }));
  }, []);

  const addZone = useCallback(() => {
    setForm((prev) => {
      const zone = prev.newZone.trim();
      if (!zone) return prev;
      return {
        ...prev,
        zones: toUniqueStrings([...prev.zones, zone]),
        newZone: "",
      };
    });
  }, []);

  const removeZone = useCallback((zoneToRemove: string) => {
    setForm((prev) => ({
      ...prev,
      zones: prev.zones.filter((z) => z !== zoneToRemove),
    }));
  }, []);

  const save = useCallback(() => {
    saveMutation.mutate(form);
  }, [form, saveMutation]);

  const reload = useCallback(() => {
    setFormInitialised(false);
    void queryClient.invalidateQueries({ queryKey: partnerServiceKeys.all });
  }, [queryClient]);

  // ── Derived values ─────────────────────────────────────────────────────────

  const hourlyAmount = useMemo(
    () => Number(form.hourlyRate || form.basePrice || 0),
    [form.hourlyRate, form.basePrice],
  );

  const error = profileQuery.isError
    ? "Aucun profil artisan trouve. Remplissez le formulaire et enregistrez."
    : saveMutation.isError
      ? getErrorMessage(
          saveMutation.error,
          "Impossible d'enregistrer les services.",
        )
      : null;

  const feedback = saveMutation.isSuccess
    ? "Services enregistres avec succes."
    : null;

  return {
    categories: categoriesQuery.data ?? [],
    form,
    loading,
    saving: saveMutation.isPending,
    error,
    feedback,
    hourlyAmount,
    updateField,
    addSkill,
    toggleSkill,
    addZone,
    removeZone,
    save,
    reload,
  };
}
