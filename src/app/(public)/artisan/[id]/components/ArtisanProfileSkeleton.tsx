export default function ArtisanProfileSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-4">
        <div className="h-50 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
        <div className="h-45 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
        <div className="h-45 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
        <div className="h-80 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
      </div>
      <div className="h-80 skeleton-alive rounded-2xl bg-[#e2e8f4]" />
    </div>
  );
}
