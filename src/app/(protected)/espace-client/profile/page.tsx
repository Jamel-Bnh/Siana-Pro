import { Suspense } from "react";

import ProfilePageContent from "./components/ProfilePageContent";

export default function EspaceClientProfilePage() {
  return (
    <Suspense>
      <ProfilePageContent />
    </Suspense>
  );
}
