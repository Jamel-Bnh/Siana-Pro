import MessagesPageClient from "../../../messages/components/MessagesPageClient";

export default function MessagesPageContent() {
  return (
    <div className="h-[calc(100dvh-7rem)] overflow-hidden bg-[#edf2fb]">
      <MessagesPageClient embedded forceClientTheme />
    </div>
  );
}
