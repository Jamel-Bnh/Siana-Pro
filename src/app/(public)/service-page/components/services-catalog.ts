import type { PublicCategory, PublicService } from "@/types/public-services";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const serviceDefinitions = [
  {
    key: "plomberie",
    label: "Plomberie",
    slug: "plomberie",
    description:
      "Reparation de fuites, debouchage, installation sanitaire et entretien des reseaux d'eau.",
    image: getStaticAssetUrl("/Service-P/Plombier.jpg"),
    icon: getStaticAssetUrl("/Service-P/icons/plomberie.svg"),
  },
  {
    key: "electricite",
    label: "Électricité",
    slug: "electricite",
    description:
      "Mise aux normes, depannage, installation et securisation des circuits electriques.",
    image: getStaticAssetUrl("/Service-P/Electrician.avif"),
    icon: getStaticAssetUrl("/Service-P/icons/electricite.svg"),
  },
  {
    key: "chauffage",
    label: "Chauffage",
    slug: "chauffage",
    description:
      "Installation, maintenance et depannage des systemes de chauffage domestiques.",
    image: getStaticAssetUrl("/Service-P/Chauffage.jpg"),
    icon: "/Service-P/icons/chauffage.svg",
  },
  {
    key: "climatisation",
    label: "Climatisation",
    slug: "climatisation",
    description:
      "Entretien annuel, installation de climatiseurs et diagnostic des pannes de froid.",
    image: getStaticAssetUrl("/Service-P/technicien.avif"),
    icon: getStaticAssetUrl("/Service-P/icons/climatisation.svg"),
  },
  {
    key: "peinture",
    label: "Peinture",
    slug: "peinture",
    description:
      "Peinture interieure et exterieure, finitions decoratives et travaux de renovation.",
    image: getStaticAssetUrl("/Service-P/painteur.jpg"),
    icon: getStaticAssetUrl("/Service-P/icons/peinture.svg"),
  },
  {
    key: "platrerie",
    label: "Plâtrerie",
    slug: "platrerie",
    description:
      "Pose de plaques, faux plafonds, cloisons et enduits pour interieur propre et durable.",
    image: getStaticAssetUrl("/Service-P/Plâtrerie.jpg"),
    icon: "/Service-P/icons/platrerie.svg",
  },
  {
    key: "carrelage",
    label: "Carrelage",
    slug: "carrelage",
    description:
      "Pose de carrelage mural et au sol, jointoiement et finitions soignées.",
    image: getStaticAssetUrl("/Service-P/Carrelage.jpg"),
    icon: "/Service-P/icons/carrelage.svg",
  },
  {
    key: "menuiserie",
    label: "Menuiserie",
    slug: "menuiserie",
    description:
      "Fabrication et reparation de meubles, portes, placards et elements en bois.",
    image: getStaticAssetUrl("/Service-P/bricolage.jpg"),
    icon: "/Service-P/icons/menuiserie.svg",
  },
  {
    key: "charpente",
    label: "Charpente",
    slug: "charpente",
    description:
      "Conception, renforcement et reparation de structures bois pour toitures et ossatures.",
    image: getStaticAssetUrl("/Service-P/Charpente.jpg"),
    icon: "/Service-P/icons/charpente.svg",
  },
  {
    key: "couverture",
    label: "Couverture",
    slug: "couverture",
    description:
      "Travaux de toiture, remplacement de couverture et entretien contre les infiltrations.",
    image: getStaticAssetUrl("/Service-P/Couverture.jpg"),
    icon: "/Service-P/icons/couverture.svg",
  },
  {
    key: "maconnerie",
    label: "Maçonnerie",
    slug: "maconnerie",
    description:
      "Construction, reprise de murs, chapes, petits ouvrages et renovation de maçonnerie.",
    image: getStaticAssetUrl("/Service-P/Maçonnerie.jpg"),
    icon: "/Service-P/icons/maconnerie.svg",
  },
  {
    key: "jardinage",
    label: "Jardinage",
    slug: "jardinage",
    description:
      "Taille, tonte, entretien des jardins et amenagement d'espaces verts a domicile.",
    image: getStaticAssetUrl("/Service-P/jardinier.jpg"),
    icon: getStaticAssetUrl("/Service-P/icons/jardinage.svg"),
  },
  {
    key: "desinfection",
    label: "Désinfection",
    slug: "desinfection",
    description:
      "Désinfection des espaces, assainissement et traitement préventif des surfaces.",
    image: getStaticAssetUrl("/Service-P/technicien.avif"),
    icon: "/Service-P/icons/ramonnage.svg",
  },
  {
    key: "serrurerie",
    label: "Serrurerie",
    slug: "serrurerie",
    description:
      "Ouverture de porte, remplacement de serrure et renforcement de la securite.",
    image: getStaticAssetUrl("/Service-P/Serrurerie.jpg"),
    icon: "/Service-P/icons/serrurerie.svg",
  },
  {
    key: "vitrerie",
    label: "Vitrerie",
    slug: "vitrerie",
    description:
      "Pose et remplacement de vitres, vitrages sur mesure et depannage rapide.",
    image: getStaticAssetUrl("/Service-P/Vitrerie.jpg"),
    icon: "/Service-P/icons/vitrerie.svg",
  },
  {
    key: "isolation",
    label: "Isolation",
    slug: "isolation",
    description:
      "Isolation thermique et acoustique pour reduire les pertes d'energie et le bruit.",
    image: getStaticAssetUrl("/Service-P/Isolation.jpg"),
    icon: "/Service-P/icons/isolation.svg",
  },
  {
    key: "etancheite",
    label: "Étanchéité",
    slug: "etancheite",
    description:
      "Protection des toitures, terrasses et surfaces sensibles contre les infiltrations.",
    image: getStaticAssetUrl("/Service-P/Étanchéité.jpg"),
    icon: "/Service-P/icons/etancheite.svg",
  },
  {
    key: "ramonnage",
    label: "Ramonnage",
    slug: "ramonnage",
    description:
      "Nettoyage de conduits, chemines et evacuations pour un usage securise et conforme.",
    image: getStaticAssetUrl("/Service-P/Ramonnage.jpg"),
    icon: "/Service-P/icons/ramonnage.svg",
  },
] as const;

export type ServiceKey = (typeof serviceDefinitions)[number]["key"] | "autre";

export type CategoryWithKey = PublicCategory & { key: ServiceKey };

export type ServiceCard = {
  categoryId: number;
  categoryKey: ServiceKey;
  categorySlug: string;
  categoryName: string;
  serviceName: string;
  description: string;
  image: string | null;
  icon: string | null;
};

export const categoryLabels: Record<ServiceKey, string> = {
  plomberie: "Plomberie",
  electricite: "Électricité",
  chauffage: "Chauffage",
  climatisation: "Climatisation",
  peinture: "Peinture",
  platrerie: "Plâtrerie",
  carrelage: "Carrelage",
  menuiserie: "Menuiserie",
  charpente: "Charpente",
  couverture: "Couverture",
  maconnerie: "Maçonnerie",
  jardinage: "Jardinage",
  desinfection: "Désinfection",
  serrurerie: "Serrurerie",
  vitrerie: "Vitrerie",
  isolation: "Isolation",
  etancheite: "Étanchéité",
  ramonnage: "Ramonnage",
  autre: "Autres services",
};

export const fallbackDescriptions: Record<ServiceKey, string> = {
  plomberie:
    "Reparation de fuites, debouchage et entretien des installations sanitaires.",
  electricite:
    "Installation, mise aux normes et depannage des reseaux electriques.",
  chauffage:
    "Installation, entretien et depannage des systemes de chauffage domestiques.",
  climatisation:
    "Entretien, installation et depannage des climatisations et pompes a chaleur.",
  peinture:
    "Peinture interieur/exterieur, reprise de surfaces et finitions decoratives.",
  platrerie:
    "Pose de plaques, faux plafonds, cloisons et enduits de finition.",
  carrelage:
    "Pose de carrelage mural et au sol avec joints et finitions soignées.",
  menuiserie:
    "Travaux bois sur mesure, portes, placards, mobilier et ajustements.",
  charpente:
    "Reparation et montage de charpentes bois pour maisons et annexes.",
  couverture:
    "Travaux de toiture, remplacement de couverture et protection anti-fuites.",
  maconnerie:
    "Construction, reprise de murs et petits ouvrages de maçonnerie.",
  jardinage:
    "Entretien des jardins, taille, tonte et amenagement paysager.",
  desinfection:
    "Désinfection des espaces, assainissement des surfaces et traitement préventif.",
  serrurerie:
    "Ouverture de porte, changement de serrure et securisation.",
  vitrerie:
    "Remplacement de vitres, vitrage sur mesure et depannage rapide.",
  isolation:
    "Isolation thermique et acoustique pour maison ou local professionnel.",
  etancheite:
    "Etancheite des toitures, terrasses et surfaces exposees aux infiltrations.",
  ramonnage:
    "Nettoyage des conduits, chemines et evacuations pour un usage securise.",
  autre:
    "Service professionnel disponible avec diagnostic, intervention planifiee et suivi qualite.",
};

export const categoryImages: Record<ServiceKey, string | null> = Object.fromEntries(
  serviceDefinitions.map((definition) => [definition.key, definition.image]),
) as Record<ServiceKey, string | null>;

export const categoryIcons: Record<ServiceKey, string | null> = Object.fromEntries(
  serviceDefinitions.map((definition) => [definition.key, definition.icon]),
) as Record<ServiceKey, string | null>;

export const fallbackCategories: PublicCategory[] = serviceDefinitions.map(
  (definition, index) => ({
    id: index + 1,
    name: definition.label,
    slug: definition.slug,
    icon: definition.icon || "",
    image: definition.image || "",
    description: definition.description,
    position: index + 1,
    status: "active",
  }),
);

export const fallbackServiceByKey: Record<ServiceKey, Pick<PublicService, "name" | "description">> = {
  plomberie: { name: "Plomberie", description: fallbackDescriptions.plomberie },
  electricite: { name: "Électricité", description: fallbackDescriptions.electricite },
  chauffage: { name: "Chauffage", description: fallbackDescriptions.chauffage },
  climatisation: { name: "Climatisation", description: fallbackDescriptions.climatisation },
  peinture: { name: "Peinture", description: fallbackDescriptions.peinture },
  platrerie: { name: "Plâtrerie", description: fallbackDescriptions.platrerie },
  carrelage: { name: "Carrelage", description: fallbackDescriptions.carrelage },
  menuiserie: { name: "Menuiserie", description: fallbackDescriptions.menuiserie },
  charpente: { name: "Charpente", description: fallbackDescriptions.charpente },
  couverture: { name: "Couverture", description: fallbackDescriptions.couverture },
  maconnerie: { name: "Maçonnerie", description: fallbackDescriptions.maconnerie },
  jardinage: { name: "Jardinage", description: fallbackDescriptions.jardinage },
  desinfection: { name: "Désinfection", description: fallbackDescriptions.desinfection },
  serrurerie: { name: "Serrurerie", description: fallbackDescriptions.serrurerie },
  vitrerie: { name: "Vitrerie", description: fallbackDescriptions.vitrerie },
  isolation: { name: "Isolation", description: fallbackDescriptions.isolation },
  etancheite: { name: "Étanchéité", description: fallbackDescriptions.etancheite },
  ramonnage: { name: "Ramonnage", description: fallbackDescriptions.ramonnage },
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

  if (normalized.includes("plomb")) return "plomberie";
  if (normalized.includes("elect")) return "electricite";
  if (normalized.includes("chauff")) return "chauffage";
  if (normalized.includes("clim")) return "climatisation";
  if (normalized.includes("peint")) return "peinture";
  if (normalized.includes("platr") || normalized.includes("plaqu")) return "platrerie";
  if (normalized.includes("carrel")) return "carrelage";
  if (normalized.includes("menuis")) return "menuiserie";
  if (normalized.includes("charp")) return "charpente";
  if (normalized.includes("couv") || normalized.includes("toit")) return "couverture";
  if (normalized.includes("macon") || normalized.includes("maçon")) return "maconnerie";
  if (normalized.includes("jardin") || normalized.includes("paysag")) return "jardinage";
  if (normalized.includes("desinf") || normalized.includes("sanit")) return "desinfection";
  if (normalized.includes("serr")) return "serrurerie";
  if (normalized.includes("vitre") || normalized.includes("vitr")) return "vitrerie";
  if (normalized.includes("isol")) return "isolation";
  if (normalized.includes("etanch")) return "etancheite";
  if (normalized.includes("ramon")) return "ramonnage";

  return "autre";
}