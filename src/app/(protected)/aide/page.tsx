import { Suspense } from "react";

import AidePageContent from "./components/AidePageContent";

export default function AidePage() {
  return (
    <Suspense>
      <AidePageContent />
    </Suspense>
  );
}