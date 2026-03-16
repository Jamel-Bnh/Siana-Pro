import type { Metadata } from "next";
import ServicesPageClient from "./components/ServicesPageClient";

export const metadata: Metadata = {
  title: "Nos Services | Siana Pro",
  description: "Decouvrez les services professionnels disponibles sur Siana Pro.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
