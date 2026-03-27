// src/app/providers.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, useState } from "react";
import NavigationProgressProvider from "@/providers/navigation-progress-provider";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<>{children}</>}>
        <NavigationProgressProvider>{children}</NavigationProgressProvider>
      </Suspense>
    </QueryClientProvider>
  );
}
