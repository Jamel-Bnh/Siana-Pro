import { Suspense } from "react";

import ClientProfileContent from "../components/ClientProfileContent";

export default function EspaceClientProfilePage() {
  return (
    <Suspense>
      <ClientProfileContent />
    </Suspense>
  );
}
