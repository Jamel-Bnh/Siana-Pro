import type { PublicCategory, PublicService } from "@/types/public-services";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

export type ServiceKey =
  | "plomberie"
  | "electricite"
  | "peinture"
  | "jardinage"
  | "climatisation"
  | "desinfection"
  | "autre";

export type CategoryWithKey = PublicCategory & { key: ServiceKey };

export type ServiceCard = {
  categoryId: number;
  categoryName: string;
  serviceName: string;
  description: string;
  image: string | null;
  icon: string | null;
};

export const categoryLabels: Record<ServiceKey, string> = {
  plomberie: "Plomberie",
  electricite: "Électricité",
  peinture: "Peinture",
  jardinage: "Jardinage",
  climatisation: "Climatisation",
  desinfection: "Désinfection",
  autre: "Autres services",
};

export const fallbackDescriptions: Record<ServiceKey, string> = {
  plomberie:
    "Reparation de fuites, debouchage de canalisations, installation sanitaire et maintenance chauffe-eau.",
  electricite:
    "Installation complete, mise aux normes, depannage electrique et pose de luminaires.",
  peinture:
    "Peinture interieure et exterieure, enduit, papier peint et finitions decoratives soignees.",
  jardinage:
    "Entretien des jardins, taille, tonte et amenagement d'espaces verts a domicile.",
  climatisation:
    "Entretien annuel, installation de climatiseurs split, diagnostic et recharge de gaz.",
  desinfection:
    "Desinfection preventive et curative des espaces residentiels et professionnels.",
  autre:
    "Service professionnel disponible avec diagnostic, intervention planifiee et suivi qualite.",
};

export const categoryImages: Record<ServiceKey, string | null> = {
  plomberie: getStaticAssetUrl("/Service-P/Plombier.jpg"),
  electricite: getStaticAssetUrl("/Service-P/Electrician.avif"),
  peinture: getStaticAssetUrl("/Service-P/painteur.jpg"),
  jardinage: getStaticAssetUrl("/Service-P/jardinier.jpg"),
  climatisation: getStaticAssetUrl("/Service-P/technicien.avif"),
  desinfection: getStaticAssetUrl("/Service-P/technicien.avif"),
  autre: null,
};

export const categoryIcons: Record<ServiceKey, string | null> = {
  plomberie: getStaticAssetUrl("/Service-P/icons/plomberie.svg"),
  electricite: getStaticAssetUrl("/Service-P/icons/electricite.svg"),
  peinture: getStaticAssetUrl("/Service-P/icons/peinture.svg"),
  jardinage: getStaticAssetUrl("/Service-P/icons/jardinage.svg"),
  climatisation: getStaticAssetUrl("/Service-P/icons/climatisation.svg"),
  desinfection: getStaticAssetUrl("/Service-P/icons/bricolage.svg"),
  autre: null,
};

export const fallbackCategories: PublicCategory[] = [
  { id: 1, name: "Plomberie", slug: "plomberie", icon: "", image: "", description: "", position: 1, status: "active" },
  { id: 2, name: "Électricité", slug: "electricite", icon: "", image: "", description: "", position: 2, status: "active" },
  { id: 3, name: "Peinture", slug: "peinture", icon: "", image: "", description: "", position: 3, status: "active" },
  { id: 4, name: "Jardinage", slug: "jardinage", icon: "", image: "", description: "", position: 4, status: "active" },
  { id: 5, name: "Climatisation", slug: "climatisation", icon: "", image: "", description: "", position: 5, status: "active" },
  { id: 6, name: "Désinfection", slug: "desinfection", icon: "", image: "", description: "", position: 6, status: "active" },
];

export const fallbackServiceByKey: Record<ServiceKey, Pick<PublicService, "name" | "description">> = {
  plomberie: { name: "Plomberie", description: fallbackDescriptions.plomberie },
  electricite: { name: "Électricité", description: fallbackDescriptions.electricite },
  peinture: { name: "Peinture", description: fallbackDescriptions.peinture },
  jardinage: { name: "Jardinage", description: fallbackDescriptions.jardinage },
  climatisation: { name: "Climatisation", description: fallbackDescriptions.climatisation },
  desinfection: { name: "Désinfection", description: fallbackDescriptions.desinfection },
  autre: { name: "Service", description: fallbackDescriptions.autre },
};

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function resolveServiceKey(value: string): ServiceKey {
  const normalized = normalizeText(value);

  if (normalized.includes("plomb")) {
    return "plomberie";
  }

  if (normalized.includes("electri")) return "electricite";

  if (normalized.includes("peint")) {
    return "peinture";
  }

  if (normalized.includes("jardin") || normalized.includes("menuis")) {
    return "jardinage";
  }

  if (normalized.includes("clim")) {
    return "climatisation";
  }

  if (
    normalized.includes("desinfect") ||
    normalized.includes("desinfe") ||
    normalized.includes("disinfect") ||
    normalized.includes("serr")
  ) {
    return "desinfection";
  }

  return "autre";
}