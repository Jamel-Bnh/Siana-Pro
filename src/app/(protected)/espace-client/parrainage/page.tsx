import { Suspense } from "react";

import ParrainagePageContent from "./components/ParrainagePageContent";

export default function EspaceClientParrainagePage() {
  return (
    <Suspense>
      <ParrainagePageContent />
    </Suspense>
  );
}
