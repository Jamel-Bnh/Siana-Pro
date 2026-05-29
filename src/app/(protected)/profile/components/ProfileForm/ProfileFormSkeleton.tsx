export default function ProfileFormSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-4 py-4 sm:px-6 sm:py-5">
        <div className="h-4 w-28 rounded-full bg-gray-100 skeleton-alive" />
        <div className="mt-3 h-3 w-60 max-w-full rounded-full bg-gray-100 skeleton-alive" />
      </div>

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="h-20 w-20 shrink-0 rounded-full bg-gray-100 skeleton-alive" />
          <div className="min-w-0 flex-1 space-y-3">
            <div className="h-4 w-40 rounded-full bg-gray-100 skeleton-alive" />
            <div className="h-3 w-full max-w-lg rounded-full bg-gray-100 skeleton-alive" />
            <div className="flex flex-wrap gap-2">
              <div className="h-9 w-36 rounded-lg bg-gray-100 skeleton-alive" />
              <div className="h-9 w-24 rounded-lg bg-gray-100 skeleton-alive" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className={`h-14 rounded-xl bg-gray-100 skeleton-alive ${
                index === 4 ? "md:col-span-2" : ""
              }`}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-5 w-20 rounded-full bg-gray-100 skeleton-alive" />
          <div className="h-11 w-full rounded-xl bg-gray-100 skeleton-alive sm:w-48" />
        </div>
      </div>
    </div>
  );
}
