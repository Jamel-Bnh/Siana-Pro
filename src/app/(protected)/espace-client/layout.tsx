import Navbar from "@/components/navigation/Navbar";
import EspaceClientSidebar from "@/app/(protected)/espace-client/components/EspaceClientSidebar";

export default function EspaceClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className=" flex w-full max-w-430 flex-1 flex-col gap-4 px-3 py-4 lg:flex-row lg:items-start lg:gap-6 lg:px-6">
        <EspaceClientSidebar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
