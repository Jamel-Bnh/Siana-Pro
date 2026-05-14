import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

/**
 * Transform Cloudinary collection URLs to direct delivery URLs.
 * collection.cloudinary.com URLs are not directly loadable - need to convert to res.cloudinary.com.
 */
export function transformImageUrl(
  url: string | null | undefined,
): string | null {
  if (!url) return null;

  // If it's a collection.cloudinary.com URL, transform it to a delivery URL
  if (url.includes("collection.cloudinary.com")) {
    // Format: https://collection.cloudinary.com/{cloud_name}/{asset_id}
    const match = url.match(/collection\.cloudinary\.com\/([^/]+)\/(.+)$/);
    if (match) {
      const [, cloudName, assetId] = match;
      // Return proper Cloudinary delivery URL
      return `https://res.cloudinary.com/${cloudName}/image/upload/${assetId}`;
    }
  }

  // Return URL as-is for local paths or other URLs
  return url;
}

export type CategoryAssetType = "image" | "icon";

const categoryAssetFallbacks: Record<
  string,
  Partial<Record<CategoryAssetType, string>>
> = {
  plomberie: {
    image: getStaticAssetUrl("/Service-P/Plombier.jpg"),
    icon: getStaticAssetUrl("/Service-P/icons/plomberie.svg"),
  },
};

export function getCategoryAssetFallbackUrl(
  categorySlug: string | null | undefined,
  assetType: CategoryAssetType,
): string | null {
  if (!categorySlug) {
    return null;
  }

  return categoryAssetFallbacks[categorySlug]?.[assetType] ?? null;
}

export function resolveCategoryAssetUrl(
  url: string | null | undefined,
  categorySlug: string | null | undefined,
  assetType: CategoryAssetType,
): string | null {
  const transformedUrl = transformImageUrl(url);
  const fallbackUrl = getCategoryAssetFallbackUrl(categorySlug, assetType);

  if (!transformedUrl) {
    return fallbackUrl;
  }

  if (url?.includes("collection.cloudinary.com") && fallbackUrl) {
    return fallbackUrl;
  }

  return transformedUrl;
}

/**
 * Check if URL is from Cloudinary
 */
export function isCloudinaryUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  return url.includes("cloudinary.com");
}

/**
 * Check if URL is a local asset
 */
export function isLocalAsset(url: string | null | undefined): boolean {
  if (!url) return false;
  return url.startsWith("/") && !url.includes("cloudinary.com");
}
