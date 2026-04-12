import MessagesPageClient from "../../../messages/components/MessagesPageClient";

export default function MessagesPageContent() {
  return (
    <div className="min-h-screen bg-[#f4f6fb] px-3 py-4 lg:px-6">
      <div className="mx-auto max-w-430 space-y-3">
        <h1 className="text-xl font-bold text-[#1d2942]">Espace Artisan</h1>
        <div className="h-[calc(100dvh-8rem)] overflow-hidden rounded-3xl border border-[#e4e8f2] bg-white shadow-sm">
          <MessagesPageClient embedded />
        </div>
      </div>
    </div>
  );
}
