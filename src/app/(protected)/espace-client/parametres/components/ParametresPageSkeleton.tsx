import { Skeleton } from "@/components/ui/skeleton";

export default function ParametresPageSkeleton() {
  return (
    <section className="min-h-[72vh] overflow-hidden rounded-2xl bg-[#eef3fb] px-5 py-6 lg:px-7">
      <div className="mb-6 space-y-2">
        <Skeleton className="h-10 w-72 bg-[#d9e6ff]" />
        <Skeleton className="h-4 w-96 max-w-full bg-[#dce7fb]" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          <article className="rounded-xl border border-[#dbe5f6] bg-white p-4">
            <div className="mb-4 flex items-start gap-3">
              <Skeleton className="h-8 w-8 rounded-lg bg-[#e6eeff]" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-48 bg-[#e5edff]" />
                <Skeleton className="h-4 w-64 bg-[#edf3ff]" />
              </div>
            </div>

            <Skeleton className="h-16 w-full rounded-lg bg-[#eef3fb]" />
            <Skeleton className="mt-3 h-20 w-full rounded-lg bg-[#f1f5fc]" />
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Skeleton className="h-20 rounded-lg bg-[#f3f7fe]" />
              <Skeleton className="h-20 rounded-lg bg-[#f3f7fe]" />
            </div>
          </article>

          <article className="rounded-xl border border-[#dbe5f6] bg-white p-4">
            <div className="mb-4 flex items-start gap-3">
              <Skeleton className="h-8 w-8 rounded-lg bg-[#ffeddc]" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-56 bg-[#eef3ff]" />
                <Skeleton className="h-4 w-72 bg-[#edf3ff]" />
              </div>
            </div>

            <div className="space-y-2 rounded-lg border border-[#e8edf7] p-3">
              <Skeleton className="h-8 w-full bg-[#f3f7ff]" />
              <Skeleton className="h-14 w-full bg-[#f6f9ff]" />
              <Skeleton className="h-14 w-full bg-[#f6f9ff]" />
              <Skeleton className="h-14 w-full bg-[#f6f9ff]" />
            </div>
          </article>
        </div>

        <aside className="space-y-4">
          <article className="rounded-xl border border-[#dbe5f6] bg-white p-4">
            <Skeleton className="h-6 w-48 bg-[#e6eeff]" />
            <div className="mt-3 space-y-3">
              <Skeleton className="h-14 w-full bg-[#f4f8ff]" />
              <Skeleton className="h-14 w-full bg-[#f4f8ff]" />
              <Skeleton className="h-14 w-full bg-[#f4f8ff]" />
              <Skeleton className="h-11 w-full bg-[#d9e6ff]" />
            </div>
          </article>

          <article className="rounded-xl bg-[#21409a] p-4">
            <Skeleton className="h-3 w-20 bg-white/25" />
            <Skeleton className="mt-3 h-8 w-44 bg-white/30" />
            <Skeleton className="mt-3 h-4 w-full bg-white/20" />
            <Skeleton className="mt-2 h-4 w-3/4 bg-white/20" />
            <Skeleton className="mt-4 h-10 w-full bg-[#ff8a3d]" />
          </article>

          <article className="rounded-xl border border-dashed border-[#f7b4ad] bg-[#fff8f8] p-4">
            <Skeleton className="h-5 w-32 bg-[#ffd9d5]" />
            <Skeleton className="mt-3 h-4 w-full bg-[#ffe7e4]" />
            <Skeleton className="mt-2 h-4 w-4/5 bg-[#ffe7e4]" />
            <Skeleton className="mt-4 h-4 w-52 bg-[#ffd9d5]" />
          </article>
        </aside>
      </div>
    </section>
  );
}
