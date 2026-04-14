import { Suspense } from "react";

import FacturesHistoryPageContent from "./components/FacturesHistoryPageContent";

export default function EspaceClientFacturesPage() {
  return (
    <Suspense>
      <FacturesHistoryPageContent />
    </Suspense>
  );
}
