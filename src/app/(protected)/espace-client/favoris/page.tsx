import { Suspense } from "react";

import FavorisPageContent from "../components/FavorisPageContent";

export default function EspaceClientFavorisPage() {
  return (
    <Suspense>
      <FavorisPageContent embedded />
    </Suspense>
  );
}
