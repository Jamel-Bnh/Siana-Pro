import { Suspense } from "react";

import ParametresPageContent from "../components/ParametresPageContent";

export default function EspaceClientParametresPage() {
  return (
    <Suspense>
      <ParametresPageContent />
    </Suspense>
  );
}
