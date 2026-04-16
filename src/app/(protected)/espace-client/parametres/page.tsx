import { Suspense } from "react";

import ParametresPageContent from "@/app/(protected)/espace-client/parametres/components/ParametresPageContent";
import ParametresPageSkeleton from "@/app/(protected)/espace-client/parametres/components/ParametresPageSkeleton";

export default function EspaceClientParametresPage() {
  return (
    <Suspense fallback={<ParametresPageSkeleton />}>
      <ParametresPageContent />
    </Suspense>
  );
}
