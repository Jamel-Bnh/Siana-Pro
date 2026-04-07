import Navbar from "@/components/navigation/Navbar";
import EspaceClientSidebar from "@/app/(protected)/espace-client/layout/components/EspaceClientSidebar";

export default function EspaceClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className="mx-auto flex w-full max-w-430 flex-1 flex-col gap-4 px-3 py-4 lg:flex-row lg:items-start lg:gap-6 lg:px-6 lg:py-4">
        <div className="lg:flex lg:w-78 lg:justify-center lg:items-center lg:pl-2">
          <EspaceClientSidebar />
        </div>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
