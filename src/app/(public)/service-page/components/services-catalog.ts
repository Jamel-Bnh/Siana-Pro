import type { PublicCategory, PublicService } from "@/types/public-services";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

export type ServiceKey =
  | "plomberie"
  | "electricite"
  | "peinture"
  | "menuiserie"
  | "climatisation"
  | "serrurerie"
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
  menuiserie: "Menuiserie",
  climatisation: "Climatisation",
  serrurerie: "Serrurerie",
  autre: "Autres services",
};

export const fallbackDescriptions: Record<ServiceKey, string> = {
  plomberie:
    "Reparation de fuites, debouchage de canalisations, installation sanitaire et maintenance chauffe-eau.",
  electricite:
    "Installation complete, mise aux normes, depannage electrique et pose de luminaires.",
  peinture:
    "Peinture interieure et exterieure, enduit, papier peint et finitions decoratives soignees.",
  menuiserie:
    "Fabrication et reparation de meubles, pose d'elements en bois et ajustements sur mesure.",
  climatisation:
    "Entretien annuel, installation de climatiseurs split, diagnostic et recharge de gaz.",
  serrurerie:
    "Ouverture de portes, remplacement de serrures et renforcement de la securite.",
  autre:
    "Service professionnel disponible avec diagnostic, intervention planifiee et suivi qualite.",
};

export const categoryImages: Record<ServiceKey, string | null> = {
  plomberie: getStaticAssetUrl("/Service-P/Plombier.jpg"),
  electricite: getStaticAssetUrl("/Service-P/Electrician.avif"),
  peinture: getStaticAssetUrl("/Service-P/painteur.jpg"),
  menuiserie: getStaticAssetUrl("/Service-P/bricolage.jpg"),
  climatisation: getStaticAssetUrl("/Service-P/technicien.avif"),
  serrurerie: getStaticAssetUrl("/Service-P/bricolage.jpg"),
  autre: null,
};

export const categoryIcons: Record<ServiceKey, string | null> = {
  plomberie: getStaticAssetUrl("/Service-P/icons/plomberie.svg"),
  electricite: getStaticAssetUrl("/Service-P/icons/electricite.svg"),
  peinture: getStaticAssetUrl("/Service-P/icons/peinture.svg"),
  menuiserie: getStaticAssetUrl("/Service-P/icons/bricolage.svg"),
  climatisation: getStaticAssetUrl("/Service-P/icons/climatisation.svg"),
  serrurerie: getStaticAssetUrl("/Service-P/icons/bricolage.svg"),
  autre: null,
};

export const fallbackCategories: PublicCategory[] = [
  { id: 1, name: "Plomberie", slug: "plomberie", icon: "", image: "", description: "", position: 1, status: "active" },
  { id: 2, name: "Électricité", slug: "electricite", icon: "", image: "", description: "", position: 2, status: "active" },
  { id: 3, name: "Peinture", slug: "peinture", icon: "", image: "", description: "", position: 3, status: "active" },
  { id: 4, name: "Menuiserie", slug: "menuiserie", icon: "", image: "", description: "", position: 4, status: "active" },
  { id: 5, name: "Climatisation", slug: "climatisation", icon: "", image: "", description: "", position: 5, status: "active" },
  { id: 6, name: "Serrurerie", slug: "serrurerie", icon: "", image: "", description: "", position: 6, status: "active" },
];

export const fallbackServiceByKey: Record<ServiceKey, Pick<PublicService, "name" | "description">> = {
  plomberie: { name: "Plomberie", description: fallbackDescriptions.plomberie },
  electricite: { name: "Électricité", description: fallbackDescriptions.electricite },
  peinture: { name: "Peinture", description: fallbackDescriptions.peinture },
  menuiserie: { name: "Menuiserie", description: fallbackDescriptions.menuiserie },
  climatisation: { name: "Climatisation", description: fallbackDescriptions.climatisation },
  serrurerie: { name: "Serrurerie", description: fallbackDescriptions.serrurerie },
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

  if (normalized.includes("menuis")) {
    return "menuiserie";
  }

  if (normalized.includes("clim")) {
    return "climatisation";
  }

  if (normalized.includes("serr")) {
    return "serrurerie";
  }

  return "autre";
}