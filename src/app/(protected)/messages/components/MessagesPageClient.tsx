"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";
import { CircleAlert } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import Navbar from "@/components/navigation/Navbar";
import { ConversationSidebar } from "./chat/sidebar/ConversationSidebar";
import { ConversationThread } from "./chat/conversationthread/ConversationThread";
import { resolveChatTheme, resolveClientChatTheme } from "./chat/chat-theme";
import { useChat } from "../hooks/useChat";
import { mobileNavState } from "@/lib/nav-state";

const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;

type MessagesPageClientProps = {
  embedded?: boolean;
  forceClientTheme?: boolean;
};

export default function MessagesPageClient({
  embedded = false,
  forceClientTheme = false,
}: MessagesPageClientProps) {
  const {
    sessionUser,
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
  const chatTheme = useMemo(
    () =>
      forceClientTheme
        ? resolveClientChatTheme()
        : resolveChatTheme(sessionUser),
    [forceClientTheme, sessionUser],
  );
  const topOffsetClass = embedded ? "top-4 md:top-4" : "top-18 md:top-20";
  const shellSurfaceClass = embedded ? "bg-[#edf2fb]" : "bg-[#f3efea]";
  const contentSurfaceClass = embedded
    ? "border-[#dbe6fa] bg-[#eef4ff]"
    : "border-[#e9ded4] bg-[#f3efea]";

  const chatThemeStyle = useMemo(
    () =>
      ({
        "--chat-accent": chatTheme.accent,
        "--chat-accent-strong": chatTheme.accentStrong,
        "--chat-accent-soft-bg": chatTheme.accentSoftBg,
        "--chat-accent-soft-bg-hover": chatTheme.accentSoftBgHover,
        "--chat-accent-soft-border": chatTheme.accentSoftBorder,
        "--chat-accent-soft-text": chatTheme.accentSoftText,
        "--chat-accent-muted": chatTheme.accentMuted,
        "--chat-accent-glow": chatTheme.accentGlow,
        "--chat-accent-glow-strong": chatTheme.accentGlowStrong,
        "--chat-skeleton-base": chatTheme.skeletonBase,
        "--chat-skeleton-highlight": chatTheme.skeletonHighlight,
      }) as CSSProperties,
    [chatTheme],
  );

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

  useEffect(() => {
    mobileNavState.setHidden(mobileConversationOpen);
    return () => mobileNavState.setHidden(false);
  }, [mobileConversationOpen]);

  return (
    <div
      style={chatThemeStyle}
      className={`relative flex ${embedded ? "h-full min-h-0" : "h-dvh"} ${shellSurfaceClass} flex-col overflow-hidden`}
    >
      {!embedded ? <Navbar /> : null}

      <motion.div
        aria-hidden="true"
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : {
                opacity: [0.2, 0.34, 0.2],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 5.6,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        style={{
          background:
            "radial-gradient(ellipse at center, var(--chat-accent-glow), transparent 72%)",
        }}
        className={`pointer-events-none absolute inset-x-0 ${embedded ? "top-6" : "top-20"} z-0 h-24 blur-2xl`}
      />

      <AnimatePresence>
        {pageError || actionError ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.26,
              ease: EASE_SMOOTH,
            }}
            className={`pointer-events-none fixed inset-x-0 ${topOffsetClass} z-50 flex justify-center px-4`}
          >
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={
                reduceMotion ? undefined : { opacity: 0, filter: "blur(4px)" }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: EASE_SMOOTH,
              }}
              style={{
                borderColor: "var(--chat-accent-soft-border)",
                color: "var(--chat-accent-soft-text)",
              }}
              className="max-w-xl rounded-2xl border bg-white/95 px-4 py-3 text-sm shadow-[0_18px_40px_-30px_rgba(31,20,14,0.5)] backdrop-blur"
            >
              <div className="flex items-start gap-2">
                <CircleAlert
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--chat-accent)" }}
                />
                <span>{actionError || pageError}</span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.42, ease: EASE_SMOOTH }}
        className={`relative z-10 flex min-h-0 flex-1 overflow-hidden  ${contentSurfaceClass}`}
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
