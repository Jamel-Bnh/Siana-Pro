"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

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
    .map((value) => value.trim())
    .filter((value, index, arr) => value.length > 0 && arr.indexOf(value) === index);
}

function normalizeTextKey(value: string) {
  return value.trim().toLowerCase();
}

function toUniqueSkills(values: string[]) {
  const seen = new Set<string>();

  return values
    .map((value) => value.trim())
    .filter((value) => {
      if (!value) {
        return false;
      }

      const key = normalizeTextKey(value);
      if (seen.has(key)) {
        return false;
      }

      seen.add(key);
      return true;
    })
    .map((name) => ({ name, enabled: true }));
}

function findPricingByType(pricing: PartnerPricingItem[], type: PartnerPricingItem["type"]) {
  return pricing.find((row) => row.type === type);
}

export function usePartnerServices() {
  const [categories, setCategories] = useState<CategoriesResponse["data"]>([]);
  const [existingProfile, setExistingProfile] = useState<PartnerArtisanProfile | null>(null);
  const [form, setForm] = useState<ServiceFormState>(INITIAL_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const [categoriesResult, profileResult, pricingResult, meResult] = await Promise.allSettled([
      apiClient.get<CategoriesResponse>("/api/public/category"),
      apiClient.get<PartnerProfileResponse>("/api/partner/artisan-profile"),
      apiClient.get<PartnerPricingResponse>("/api/partner/pricing"),
      apiClient.get<PartnerMeResponse>("/api/user/"),
    ]);

    let resolvedCategories: CategoriesResponse["data"] = [];
    if (categoriesResult.status === "fulfilled") {
      resolvedCategories = categoriesResult.value.data.data ?? [];
    }
    setCategories(resolvedCategories);

    const nextForm: ServiceFormState = { ...INITIAL_FORM };
    setExistingProfile(null);

    if (profileResult.status === "fulfilled") {
      const profile = profileResult.value.data.data;
      setExistingProfile(profile ?? null);
      nextForm.categoryId = profile?.category_id ? String(profile.category_id) : "";
      nextForm.basePrice = profile?.base_price ? String(profile.base_price) : "";
      nextForm.description = profile?.description || "";
      nextForm.isActive = (profile?.status || "active") === "active";
      nextForm.skills = toUniqueSkills(profile?.tags || []);
      nextForm.zones = toUniqueStrings(profile?.intervention_zones || []);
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

    if (meResult.status === "fulfilled") {
      const me = meResult.value.data.user;
      const delegationName = me.delegation?.name?.trim() || "";
      const districtName = me.delegation?.district?.name?.trim() || "";
      const locationLabel = [delegationName, districtName].filter(Boolean).join(", ");
      const locationAddress = (me.address || "").trim();

      nextForm.locationLabel = locationLabel;
      nextForm.locationAddress = locationAddress || locationLabel;

      if (nextForm.zones.length === 0) {
        nextForm.zones = toUniqueStrings([delegationName, districtName]);
      }
    }

    if (nextForm.skills.length === 0) {
      const fallbackSkills =
        resolvedCategories.slice(0, 3).map((category) => category.name) || [];

      nextForm.skills = toUniqueSkills(
        fallbackSkills.length > 0
          ? fallbackSkills
          : ["Plomberie", "Chauffage", "Electricite"],
      );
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

  const addSkill = useCallback((name: string) => {
    const trimmed = name.trim();

    if (!trimmed) {
      return;
    }

    setForm((previous) => {
      const exists = previous.skills.some(
        (skill) => normalizeTextKey(skill.name) === normalizeTextKey(trimmed),
      );

      if (exists) {
        return previous;
      }

      return {
        ...previous,
        skills: [...previous.skills, { name: trimmed, enabled: true }],
      };
    });
  }, []);

  const toggleSkill = useCallback((name: string) => {
    setForm((previous) => ({
      ...previous,
      skills: previous.skills.map((skill) =>
        normalizeTextKey(skill.name) === normalizeTextKey(name)
          ? { ...skill, enabled: !skill.enabled }
          : skill,
      ),
    }));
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
      const activeSkills = toUniqueStrings(
        form.skills.filter((skill) => skill.enabled).map((skill) => skill.name),
      );

      if (activeSkills.length === 0) {
        throw new Error("Ajoutez au moins une competence active.");
      }

      const requestedCategoryId = Number.parseInt(form.categoryId, 10);
      const inferredCategoryId = categories.find(
        (category) => normalizeTextKey(category.name) === normalizeTextKey(activeSkills[0]),
      )?.id;
      const categoryId =
        Number.isFinite(requestedCategoryId) && requestedCategoryId > 0
          ? requestedCategoryId
          : inferredCategoryId || categories[0]?.id || 0;

      let basePrice = Number.parseFloat(form.basePrice);
      const hourlyRate = Number.parseFloat(form.hourlyRate || "0");
      const m2Rate = Number.parseFloat(form.m2Rate || "0");

      if (!Number.isFinite(categoryId) || categoryId <= 0) {
        throw new Error("Choisissez une categorie.");
      }

      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        basePrice = Number.isFinite(hourlyRate) && hourlyRate > 0 ? hourlyRate : 45;
      }

      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        throw new Error("Le tarif de base doit etre superieur a 0.");
      }

      const safeDescription = form.description.trim() || existingProfile?.description || "Services artisan";
      const safeCoverImage = existingProfile?.cover_image || "";
      const safePortfolio = existingProfile?.portfolio_images || [];

      await apiClient.put<PartnerProfileResponse>("/api/partner/artisan-profile", {
        body: {
          category_id: categoryId,
          base_price: basePrice,
          description: safeDescription,
          tags: activeSkills,
          intervention_zones: toUniqueStrings(form.zones),
          status: form.isActive ? "active" : "inactive",
          portfolio_images: safePortfolio,
          cover_image: safeCoverImage,
        },
      });

      const locationAddress = form.locationAddress.trim() || form.locationLabel.trim();
      if (locationAddress) {
        await apiClient.patch<PartnerMeResponse>("/api/user/", {
          body: {
            address: locationAddress,
          },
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
  }, [categories, existingProfile, form, load]);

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
    addSkill,
    toggleSkill,
    addZone,
    removeZone,
    save,
    reload: load,
  };
}
