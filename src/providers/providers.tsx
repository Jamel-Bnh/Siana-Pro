// src/app/providers.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import NavigationProgressProvider from "@/providers/navigation-progress-provider";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationProgressProvider>{children}</NavigationProgressProvider>
    </QueryClientProvider>
  );
}
