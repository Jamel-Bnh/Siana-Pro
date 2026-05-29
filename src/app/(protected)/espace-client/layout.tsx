import Navbar from "@/components/navigation/Navbar";
import EspaceClientSidebar from "@/app/(protected)/espace-client/layout/components/EspaceClientSidebar";

export default function EspaceClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className="w-full max-w-430 flex-1 px-3 pt-4  pb-20 lg:min-h-[calc(100dvh-88px)] lg:flex lg:items-stretch lg:gap-6 lg:px-6 lg:py-0">
        <aside className="hidden lg:flex lg:w-78 lg:self-stretch lg:justify-center">
          <EspaceClientSidebar />
        </aside>
        <main className="min-w-0 flex-1 lg:py-4">{children}</main>
      </div>
    </div>
  );
}
