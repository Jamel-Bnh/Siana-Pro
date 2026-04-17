export default function EspaceArtisanLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen w-full bg-white">
      <main className="min-h-screen w-full">{children}</main>
    </div>
  );
}
