import Navbar from "@/components/navigation/Navbar";
import EspaceClientSidebar from "@/app/(protected)/espace-client/layout/components/EspaceClientSidebar";

export default function EspaceClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className=" flex w-full max-w-430 flex-1 flex-col gap-4 px-3 py-4 lg:min-h-[calc(100dvh-88px)] lg:flex-row lg:items-stretch lg:gap-6 lg:py-0">
        <div className="lg:flex lg:w-78 lg:self-stretch lg:justify-center lg:pl-2">
          <EspaceClientSidebar />
        </div>
        <main className="min-w-0 flex-1 lg:py-4">{children}</main>
      </div>
    </div>
  );
}
