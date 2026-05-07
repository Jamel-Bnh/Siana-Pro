"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NavBar from "../../Dashboard/components/navBar";
import SideBar from "../../Dashboard/components/sideBar";
import { usePartnerDashboard } from "../../Dashboard/hooks/dashboard";

type EspaceArtisanShellProps = {
  children: React.ReactNode;
};

export default function EspaceArtisanShell({
  children,
}: EspaceArtisanShellProps) {
  const { dashboard, loading } = usePartnerDashboard();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#edf1f8]">
      <div className="hidden lg:block">
        <SideBar dashboard={dashboard} loading={loading} />
      </div>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <NavBar onOpenSidebar={() => setMobileSidebarOpen(true)} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <AnimatePresence>
        {mobileSidebarOpen ? (
          <>
            <motion.button
              type="button"
              key="mobile-sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              aria-label="Fermer le menu"
              onClick={() => setMobileSidebarOpen(false)}
            />

            <motion.div
              key="mobile-sidebar"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-80 lg:hidden"
            >
              <SideBar
                dashboard={dashboard}
                loading={loading}
                className="h-full min-h-0 w-full max-w-none"
                onNavigate={() => setMobileSidebarOpen(false)}
              />
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
