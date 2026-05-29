import MessagesPageClient from "../../../messages/components/MessagesPageClient";

export default function MessagesPageContent() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#eef4ff_0%,#f7f9ff_36%,#f4f6fb_100%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,#ffffffcc_0%,transparent_72%)]"
      />
      <div className="relative w-full">
        <MessagesPageClient embedded forceClientTheme />
      </div>
    </div>
  );
}
