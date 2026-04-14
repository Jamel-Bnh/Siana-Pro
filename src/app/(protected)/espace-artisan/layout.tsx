import Navbar from "@/components/navigation/Navbar";
import EspaceArtisanSidebar from "@/app/(protected)/espace-artisan/layout/components/EspaceArtisanSidebar";

export default function EspaceArtisanLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <div className="flex w-full max-w-[1720px] flex-1 flex-col gap-4 px-3 py-4 lg:min-h-[calc(100dvh-88px)] lg:flex-row lg:items-stretch lg:gap-6 lg:py-0">
        <div className="lg:flex lg:w-80 lg:self-stretch lg:justify-center lg:pl-2">
          <EspaceArtisanSidebar />
        </div>
        <main className="min-w-0 flex-1 lg:py-4">{children}</main>
      </div>
    </div>
  );
}
