import { Suspense } from "react";

import AvisPageContent from "@/app/(protected)/espace-client/avis/components/AvisPageContent";

export default function EspaceClientAvisPage() {
  return (
    <Suspense>
      <AvisPageContent />
    </Suspense>
  );
}
