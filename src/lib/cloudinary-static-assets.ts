type StaticAssetPath =
  | "/login.png"
  | "/logo.png"
  | "/Container%20(1).png"
  | "/Container.png"
  | "/Icon_1.png"
  | "/verifier.png"
  | "/apropos/download1.jpg"
  | "/apropos/avatar1.png"
  | "/apropos/avatar2.png"
  | "/accueil/homepage.png"
  | "/accueil/service-plomberie.png"
  | "/Service-P/Plombier.jpg"
  | "/Service-P/Electrician.avif"
  | "/Service-P/painteur.jpg"
  | "/Service-P/bricolage.jpg"
  | "/Service-P/jardinier.jpg"
  | "/Service-P/technicien.avif"
  | "/Service-P/icons/plomberie.svg"
  | "/Service-P/icons/electricite.svg"
  | "/Service-P/icons/peinture.svg"
  | "/Service-P/icons/bricolage.svg"
  | "/Service-P/icons/climatisation.svg"
  | "/Service-P/icons/jardinage.svg"
  | "/Service-P/icons/desinfection.svg";

const assetOverrides: Partial<Record<StaticAssetPath, string | undefined>> = {
  "/login.png":
    process.env.NEXT_PUBLIC_CLOUDINARY_LOGIN_HERO_URL ??
    process.env.NEXT_PUBLIC_LOGIN_HERO_IMAGE_URL ??
    "https://res.cloudinary.com/db9w1kkz0/image/upload/v1775302515/siana-pro/fjk6ztptfsp4qlqbdz8.jpg",
  "/logo.png": process.env.NEXT_PUBLIC_CLOUDINARY_LOGO_URL,
  "/Container%20(1).png": process.env.NEXT_PUBLIC_CLOUDINARY_LOGO_WIDE_URL,
  "/Container.png": process.env.NEXT_PUBLIC_CLOUDINARY_LOGO_ICON_URL,
  "/Icon_1.png": process.env.NEXT_PUBLIC_CLOUDINARY_BREADCRUMB_HOME_ICON_URL,
  "/verifier.png": process.env.NEXT_PUBLIC_CLOUDINARY_VERIFIED_BADGE_URL,
  "/apropos/download1.jpg": process.env.NEXT_PUBLIC_CLOUDINARY_ABOUT_HERO_URL,
  "/apropos/avatar1.png": process.env.NEXT_PUBLIC_CLOUDINARY_AVATAR_ONE_URL,
  "/apropos/avatar2.png": process.env.NEXT_PUBLIC_CLOUDINARY_AVATAR_TWO_URL,
  "/accueil/homepage.png": process.env.NEXT_PUBLIC_CLOUDINARY_HOME_HERO_URL,
  "/accueil/service-plomberie.png": process.env.NEXT_PUBLIC_CLOUDINARY_SERVICE_PLOMBERIE_URL,
  "/Service-P/Plombier.jpg": process.env.NEXT_PUBLIC_CLOUDINARY_SERVICE_PLOMBIER_URL,
  "/Service-P/Electrician.avif": process.env.NEXT_PUBLIC_CLOUDINARY_SERVICE_ELECTRICIAN_URL,
  "/Service-P/painteur.jpg": process.env.NEXT_PUBLIC_CLOUDINARY_SERVICE_PAINTEUR_URL,
  "/Service-P/bricolage.jpg": process.env.NEXT_PUBLIC_CLOUDINARY_SERVICE_BRICOLAGE_URL,
  "/Service-P/jardinier.jpg": process.env.NEXT_PUBLIC_CLOUDINARY_SERVICE_JARDINAGE_URL,
  "/Service-P/technicien.avif": process.env.NEXT_PUBLIC_CLOUDINARY_SERVICE_TECHNICIEN_URL,
  "/Service-P/icons/plomberie.svg": process.env.NEXT_PUBLIC_CLOUDINARY_ICON_PLOMBERIE_URL,
  "/Service-P/icons/electricite.svg": process.env.NEXT_PUBLIC_CLOUDINARY_ICON_ELECTRICITE_URL,
  "/Service-P/icons/peinture.svg": process.env.NEXT_PUBLIC_CLOUDINARY_ICON_PEINTURE_URL,
  "/Service-P/icons/bricolage.svg": process.env.NEXT_PUBLIC_CLOUDINARY_ICON_BRICOLAGE_URL,
  "/Service-P/icons/climatisation.svg": process.env.NEXT_PUBLIC_CLOUDINARY_ICON_CLIMATISATION_URL,
  "/Service-P/icons/jardinage.svg": process.env.NEXT_PUBLIC_CLOUDINARY_ICON_JARDINAGE_URL,
  "/Service-P/icons/desinfection.svg": process.env.NEXT_PUBLIC_CLOUDINARY_ICON_DESINFECTION_URL,
};

const iconAssetPaths = new Set<StaticAssetPath>([
  "/Service-P/icons/plomberie.svg",
  "/Service-P/icons/electricite.svg",
  "/Service-P/icons/peinture.svg",
  "/Service-P/icons/bricolage.svg",
  "/Service-P/icons/climatisation.svg",
  "/Service-P/icons/jardinage.svg",
  "/Service-P/icons/desinfection.svg",
]);

function shouldUseLocalIconFallback(path: StaticAssetPath, override: string): boolean {
  return iconAssetPaths.has(path) && override.includes("/raw/upload/");
}

export function getStaticAssetUrl(path: StaticAssetPath | string): string {
  const override = assetOverrides[path as StaticAssetPath];
  if (!override || override.trim().length === 0) {
    return path;
  }

  const trimmedOverride = override.trim();
  if (shouldUseLocalIconFallback(path as StaticAssetPath, trimmedOverride)) {
    return path;
  }

  return trimmedOverride;
}

export function getStaticBackgroundImage(path: StaticAssetPath | string): string {
  return `url('${getStaticAssetUrl(path)}')`;
}
