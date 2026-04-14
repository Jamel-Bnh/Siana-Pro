"use client";

import { useCallback, useEffect, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { PartnerRequestData } from "@/types/partner-request";
import type { ApiListResponse, PublicCategory } from "@/types/public-services";

type PartnerRequestResponse = {
  status: string;
  data: PartnerRequestData | null;
};

type ActionResponse = {
  status: string;
  message?: string;
};

type UploadImagesResponse = {
  status: string;
  data?: {
    urls?: string[];
  };
};

type AssetKey = "coverImage" | "patenteDocument" | "cinFront" | "cinBack";

type AssetFilesState = Record<AssetKey, File | null>;

type AssetUrlsState = {
  coverImage: string;
  patenteDocument: string;
  cinFront: string;
  cinBack: string;
  portfolioImages: string[];
};

export type BecomePartnerFormState = {
  categoryId: string;
  basePrice: string;
  experienceYears: string;
  description: string;
  tags: string;
};

const INITIAL_FORM: BecomePartnerFormState = {
  categoryId: "",
  basePrice: "",
  experienceYears: "",
  description: "",
  tags: "",
};

const INITIAL_ASSET_FILES: AssetFilesState = {
  coverImage: null,
  patenteDocument: null,
  cinFront: null,
  cinBack: null,
};

const INITIAL_ASSET_URLS: AssetUrlsState = {
  coverImage: "",
  patenteDocument: "",
  cinFront: "",
  cinBack: "",
  portfolioImages: [],
};

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

function uniqueStrings(values: string[]) {
  return values.filter(
    (value, index) => value && values.indexOf(value) === index,
  );
}

function parseTags(value: string) {
  return uniqueStrings(
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  ).slice(0, 8);
}

function mapRequestToForm(request: PartnerRequestData) {
  return {
    categoryId: request.category_id ? String(request.category_id) : "",
    basePrice: request.base_price ? String(request.base_price) : "",
    experienceYears: request.experience_years
      ? String(request.experience_years)
      : "",
    description: request.description || "",
    tags: (request.tags || []).join(", "),
  } satisfies BecomePartnerFormState;
}

function mapRequestToAssets(request: PartnerRequestData) {
  return {
    coverImage: request.cover_image || "",
    patenteDocument: request.patente_document || "",
    cinFront: request.cin_front || "",
    cinBack: request.cin_back || "",
    portfolioImages: request.portfolio_images || [],
  } satisfies AssetUrlsState;
}

export function useBecomePartner() {
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [currentRequest, setCurrentRequest] =
    useState<PartnerRequestData | null>(null);
  const [form, setForm] = useState<BecomePartnerFormState>(INITIAL_FORM);
  const [assetFiles, setAssetFiles] =
    useState<AssetFilesState>(INITIAL_ASSET_FILES);
  const [assetUrls, setAssetUrls] =
    useState<AssetUrlsState>(INITIAL_ASSET_URLS);
  const [portfolioFiles, setPortfolioFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    const requestPromise = apiClient
      .get<PartnerRequestResponse>("/api/user/partner-request")
      .catch(() =>
        apiClient.get<PartnerRequestResponse>("/api/user/partner-request/"),
      );

    void Promise.allSettled([
      apiClient.get<ApiListResponse<PublicCategory>>("/api/public/category"),
      requestPromise,
    ])
      .then(([categoriesResult, requestResult]) => {
        if (!mounted) {
          return;
        }

        if (categoriesResult.status === "fulfilled") {
          setCategories(categoriesResult.value.data.data ?? []);
        } else {
          setCategories([]);
        }

        if (requestResult.status === "fulfilled") {
          const request = requestResult.value.data.data;
          setCurrentRequest(request);

          if (request) {
            setForm(mapRequestToForm(request));
            setAssetUrls(mapRequestToAssets(request));
          } else {
            setForm({ ...INITIAL_FORM });
            setAssetUrls({ ...INITIAL_ASSET_URLS, portfolioImages: [] });
          }
        } else {
          setCurrentRequest(null);
          setError(
            "Impossible de charger votre ancienne demande pour le moment.",
          );
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const updateField = useCallback(
    <K extends keyof BecomePartnerFormState>(
      key: K,
      value: BecomePartnerFormState[K],
    ) => {
      setForm((previous) => ({ ...previous, [key]: value }));
    },
    [],
  );

  const setAssetFile = useCallback((key: AssetKey, file: File | null) => {
    setAssetFiles((previous) => ({ ...previous, [key]: file }));
  }, []);

  const uploadFiles = useCallback(async (files: File[]) => {
    if (files.length === 0) {
      return [] as string[];
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("images", file);
    });

    const response = await apiClient.post<UploadImagesResponse>(
      "/api/upload/images",
      {
        body: formData,
      },
    );

    return response.data.data?.urls ?? [];
  }, []);

  const submit = useCallback(async () => {
    setSubmitting(true);
    setFeedback(null);
    setError(null);

    try {
      const categoryId = Number.parseInt(form.categoryId, 10);
      const basePrice = Number.parseFloat(form.basePrice);
      const experienceYears = form.experienceYears.trim()
        ? Number.parseInt(form.experienceYears, 10)
        : 0;

      if (!Number.isFinite(categoryId) || categoryId <= 0) {
        throw new Error("Selectionnez une categorie.");
      }
      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        throw new Error("Le tarif de base doit etre superieur a 0.");
      }
      if (!form.description.trim()) {
        throw new Error("La description est obligatoire.");
      }
      if (!assetUrls.coverImage && !assetFiles.coverImage) {
        throw new Error("Ajoutez une image de couverture.");
      }
      if (!assetUrls.patenteDocument && !assetFiles.patenteDocument) {
        throw new Error("Ajoutez la carte ou document de patente.");
      }
      if (
        (!assetUrls.cinFront && !assetFiles.cinFront) ||
        (!assetUrls.cinBack && !assetFiles.cinBack)
      ) {
        throw new Error("Ajoutez les deux faces de la carte CIN.");
      }

      const [
        coverImageUploads,
        patenteUploads,
        cinFrontUploads,
        cinBackUploads,
        portfolioUploads,
      ] = await Promise.all([
        assetFiles.coverImage
          ? uploadFiles([assetFiles.coverImage])
          : Promise.resolve([]),
        assetFiles.patenteDocument
          ? uploadFiles([assetFiles.patenteDocument])
          : Promise.resolve([]),
        assetFiles.cinFront
          ? uploadFiles([assetFiles.cinFront])
          : Promise.resolve([]),
        assetFiles.cinBack
          ? uploadFiles([assetFiles.cinBack])
          : Promise.resolve([]),
        portfolioFiles.length > 0
          ? uploadFiles(portfolioFiles)
          : Promise.resolve([]),
      ]);

      const nextAssetUrls: AssetUrlsState = {
        coverImage: coverImageUploads[0] || assetUrls.coverImage,
        patenteDocument: patenteUploads[0] || assetUrls.patenteDocument,
        cinFront: cinFrontUploads[0] || assetUrls.cinFront,
        cinBack: cinBackUploads[0] || assetUrls.cinBack,
        portfolioImages: uniqueStrings([
          ...(assetUrls.portfolioImages || []),
          ...portfolioUploads,
        ]).slice(0, 8),
      };

      const response = await apiClient.post<PartnerRequestResponse>(
        "/api/user/partner-request/",
        {
          body: {
            category_id: categoryId,
            base_price: basePrice,
            description: form.description.trim(),
            cover_image: nextAssetUrls.coverImage,
            portfolio_images: nextAssetUrls.portfolioImages,
            tags: parseTags(form.tags),
            experience_years:
              Number.isFinite(experienceYears) && experienceYears > 0
                ? experienceYears
                : 0,
            patente_document: nextAssetUrls.patenteDocument,
            cin_front: nextAssetUrls.cinFront,
            cin_back: nextAssetUrls.cinBack,
          },
        },
      );

      const request = response.data.data;
      if (request) {
        setCurrentRequest(request);
        setForm(mapRequestToForm(request));
        setAssetUrls(mapRequestToAssets(request));
      }

      setAssetFiles(INITIAL_ASSET_FILES);
      setPortfolioFiles([]);
      setFeedback("Votre demande partenaire a ete enregistree.");
    } catch (submitError) {
      setError(
        getErrorMessage(submitError, "Impossible d'envoyer la demande."),
      );
    } finally {
      setSubmitting(false);
    }
  }, [assetFiles, assetUrls, form, portfolioFiles, uploadFiles]);

  const cancelRequest = useCallback(async () => {
    if (!currentRequest) {
      return;
    }

    setCancelling(true);
    setFeedback(null);
    setError(null);

    try {
      await apiClient.delete<ActionResponse>("/api/user/partner-request/");

      setCurrentRequest(null);
      setForm({ ...INITIAL_FORM });
      setAssetFiles({ ...INITIAL_ASSET_FILES });
      setAssetUrls({ ...INITIAL_ASSET_URLS, portfolioImages: [] });
      setPortfolioFiles([]);
      setFeedback("Votre demande partenaire a ete annulee.");
    } catch (cancelError) {
      setError(
        getErrorMessage(
          cancelError,
          "Impossible d'annuler la demande pour le moment.",
        ),
      );
    } finally {
      setCancelling(false);
    }
  }, [currentRequest]);

  return {
    categories,
    currentRequest,
    form,
    assetFiles,
    assetUrls,
    portfolioFiles,
    loading,
    submitting,
    cancelling,
    feedback,
    error,
    updateField,
    setAssetFile,
    setPortfolioFiles,
    submit,
    cancelRequest,
  };
}
