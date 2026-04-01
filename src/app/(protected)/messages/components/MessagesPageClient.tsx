"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleAlert } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import Navbar from "@/components/navigation/Navbar";
import { ConversationSidebar } from "./chat/sidebar/ConversationSidebar";
import { ConversationThread } from "./chat/conversationthread/ConversationThread";
import { useChat } from "../hooks/useChat";

export default function MessagesPageClient() {
  const {
    currentUserId,
    searchValue,
    setSearchValue,
    conversations,
    conversationsLoading,
    activeConversation,
    activeConversationId,
    selectConversation,
    creatingConversation,
    messages,
    messagesLoading,
    loadingOlder,
    hasOlderMessages,
    sendMessage,
    sendingMessage,
    uploadImage,
    uploadingImage,
    loadOlderMessages,
    pageError,
    actionError,
    clearActionError,
    clearPageError,
  } = useChat();

  const searchParams = useSearchParams();
  const shouldAutoOpenThread = Boolean(
    searchParams.get("partnerId") ||
    searchParams.get("conversationId") ||
    searchParams.get("customerId"),
  );

  const [mobileConversationOpen, setMobileConversationOpen] =
    useState(shouldAutoOpenThread);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!actionError) {
      return;
    }

    const timer = window.setTimeout(clearActionError, 4_000);
    return () => window.clearTimeout(timer);
  }, [actionError, clearActionError]);

  useEffect(() => {
    if (!pageError) {
      return;
    }

    const timer = window.setTimeout(clearPageError, 5_000);
    return () => window.clearTimeout(timer);
  }, [pageError, clearPageError]);

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[#f3efea]">
      <Navbar />

      {(pageError || actionError) && (
        <div className="pointer-events-none fixed inset-x-0 top-18 z-50 flex justify-center px-4 md:top-20">
          <div className="max-w-xl rounded-2xl border border-[#f3d4c2] bg-white/95 px-4 py-3 text-sm text-[#6b4a38] shadow-[0_18px_40px_-30px_rgba(31,20,14,0.5)] backdrop-blur">
            <div className="flex items-start gap-2">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#f06924]" />
              <span>{actionError || pageError}</span>
            </div>
          </div>
        </div>
      )}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
        className="flex min-h-0 flex-1 overflow-hidden border-t border-[#e9ded4] bg-[#f3efea]"
      >
        <ConversationSidebar
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          conversations={conversations}
          conversationsLoading={conversationsLoading}
          creatingConversation={creatingConversation}
          activeConversationId={activeConversationId}
          mobileConversationOpen={mobileConversationOpen}
          onSelectConversation={(conversation) => {
            selectConversation(conversation.id, conversation);
            setMobileConversationOpen(true);
          }}
        />

        <ConversationThread
          currentUserId={currentUserId}
          activeConversation={activeConversation}
          messages={messages}
          messagesLoading={messagesLoading}
          hasOlderMessages={hasOlderMessages}
          loadingOlder={loadingOlder}
          loadOlderMessages={loadOlderMessages}
          sendMessage={sendMessage}
          sendingMessage={sendingMessage}
          uploadImage={uploadImage}
          uploadingImage={uploadingImage}
          mobileConversationOpen={mobileConversationOpen}
          onCloseMobileConversation={() => setMobileConversationOpen(false)}
        />
      </motion.div>
    </div>
  );
}
