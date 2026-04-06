import { Suspense } from "react";

import PaiementPageContent from "../components/PaiementPageContent";

export default function EspaceClientPaiementPage() {
  return (
    <Suspense>
      <PaiementPageContent />
    </Suspense>
  );
}
