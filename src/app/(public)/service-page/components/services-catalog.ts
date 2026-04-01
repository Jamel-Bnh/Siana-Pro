import type { PublicCategory, PublicService } from "@/types/public-services";

export type ServiceKey =
  | "plomberie"
  | "electricite"
  | "climatisation"
  | "peinture"
  | "bricolage"
  | "jardinage"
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
  electricite: "Electricite",
  climatisation: "Climatisation",
  peinture: "Peinture",
  bricolage: "Bricolage",
  jardinage: "Jardinage",
  autre: "Autres services",
};

export const fallbackDescriptions: Record<ServiceKey, string> = {
  plomberie:
    "Reparation de fuites, debouchage de canalisations, installation sanitaire et maintenance chauffe-eau.",
  electricite:
    "Installation complete, mise aux normes, depannage electrique et pose de luminaires.",
  climatisation:
    "Entretien annuel, installation de climatiseurs split, diagnostic et recharge de gaz.",
  peinture:
    "Peinture interieure et exterieure, enduit, papier peint et finitions decoratives soignees.",
  bricolage:
    "Petits travaux divers, montage de meubles, fixation d'etageres et reparations courantes.",
  jardinage:
    "Tonte de pelouse, taille de haies, entretien des plantes et nettoyage d'exterieur.",
  autre:
    "Service professionnel disponible avec diagnostic, intervention planifiee et suivi qualite.",
};

export const categoryImages: Record<ServiceKey, string | null> = {
  plomberie: "/Service-P/Plombier.jpg",
  electricite: "/Service-P/Electrician.avif",
  climatisation: "/Service-P/technicien.avif",
  peinture: "/Service-P/painteur.jpg",
  bricolage: "/Service-P/bricolage.jpg",
  jardinage: "/Service-P/jardinier.jpg",
  autre: null,
};

export const categoryIcons: Record<ServiceKey, string | null> = {
  plomberie: "/Service-P/icons/plomberie.svg",
  electricite: "/Service-P/icons/electricite.svg",
  climatisation: "/Service-P/icons/climatisation.svg",
  peinture: "/Service-P/icons/peinture.svg",
  bricolage: "/Service-P/icons/bricolage.svg",
  jardinage: "/Service-P/icons/jardinage.svg",
  autre: null,
};

export const fallbackCategories: PublicCategory[] = [
  { id: 1, name: "Plomberie", slug: "plomberie", icon: "", image: "", description: "", position: 1, status: "active" },
  { id: 2, name: "Electricite", slug: "electricite", icon: "", image: "", description: "", position: 2, status: "active" },
  { id: 3, name: "Climatisation", slug: "climatisation", icon: "", image: "", description: "", position: 3, status: "active" },
  { id: 4, name: "Peinture", slug: "peinture", icon: "", image: "", description: "", position: 4, status: "active" },
  { id: 5, name: "Bricolage", slug: "bricolage", icon: "", image: "", description: "", position: 5, status: "active" },
  { id: 6, name: "Jardinage", slug: "jardinage", icon: "", image: "", description: "", position: 6, status: "active" },
];

export const fallbackServiceByKey: Record<ServiceKey, Pick<PublicService, "name" | "description">> = {
  plomberie: { name: "Plomberie", description: fallbackDescriptions.plomberie },
  electricite: { name: "Electricite", description: fallbackDescriptions.electricite },
  climatisation: { name: "Climatisation", description: fallbackDescriptions.climatisation },
  peinture: { name: "Peinture", description: fallbackDescriptions.peinture },
  bricolage: { name: "Bricolage", description: fallbackDescriptions.bricolage },
  jardinage: { name: "Jardinage", description: fallbackDescriptions.jardinage },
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

  if (normalized.includes("plomb") || normalized.includes("plumber") || normalized.includes("plumbing")) {
    return "plomberie";
  }

  if (normalized.includes("elect")) return "electricite";

  if (normalized.includes("clim") || normalized.includes("hvac") || normalized.includes("air condition")) {
    return "climatisation";
  }

  if (normalized.includes("peint") || normalized.includes("paint") || normalized.includes("painter")) {
    return "peinture";
  }

  if (
    normalized.includes("menuis") ||
    normalized.includes("carpent") ||
    normalized.includes("lock") ||
    normalized.includes("serru") ||
    normalized.includes("bricol") ||
    normalized.includes("renov") ||
    normalized.includes("meubl")
  ) {
    return "bricolage";
  }

  if (
    normalized.includes("garden") ||
    normalized.includes("jardin") ||
    normalized.includes("pelouse") ||
    normalized.includes("haie")
  ) {
    return "jardinage";
  }

  return "autre";
}