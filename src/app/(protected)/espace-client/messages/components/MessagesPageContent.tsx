import MessagesPageClient from "../../../messages/components/MessagesPageClient";

export default function MessagesPageContent() {
  return (
    <div className="h-[calc(100dvh-8rem)] md:h-[calc(100dvh-10rem)] lg:h-[calc(100dvh-8rem)] overflow-hidden bg-[#edf2fb] rounded-xl lg:rounded-2xl">
      <MessagesPageClient embedded forceClientTheme />
    </div>
  );
}
