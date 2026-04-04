import { Suspense } from "react";

import ReservationsPageContent from "../components/ReservationsPageContent";

export default function EspaceClientReservationsPage() {
  return (
    <Suspense>
      <ReservationsPageContent />
    </Suspense>
  );
}
