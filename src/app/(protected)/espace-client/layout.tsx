import Navbar from "@/components/navigation/Navbar";
import EspaceClientSidebar from "@/app/(protected)/espace-client/layout/components/EspaceClientSidebar";

export default function EspaceClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <Navbar />
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-3 pb-20 pt-4 lg:min-h-[calc(100dvh-88px)] lg:flex lg:items-stretch lg:gap-6 lg:px-6 lg:py-0">
        <aside className="hidden lg:flex lg:w-[19.5rem] lg:self-stretch lg:justify-center">
          <EspaceClientSidebar />
        </aside>
        <main className="min-w-0 flex-1 lg:py-4">{children}</main>
      </div>
    </div>
  );
}
