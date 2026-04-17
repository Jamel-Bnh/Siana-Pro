import EspaceArtisanShell from "./layout/components/EspaceArtisanShell";

export default function EspaceArtisanLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <EspaceArtisanShell>{children}</EspaceArtisanShell>
  );
}
