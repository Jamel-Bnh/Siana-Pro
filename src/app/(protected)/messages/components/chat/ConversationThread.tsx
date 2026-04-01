"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Info,
  LoaderCircle,
  MoreVertical,
  Phone,
} from "lucide-react";

import { getChatUserAvatarUrl, getConversationTitle, isOwnMessage } from "@/lib/chat/helpers";
import { cn } from "@/lib/utils";
import type { ChatConversationSummary, ChatMessage } from "@/types/chat";
import { ChatComposer } from "./ChatComposer";
import { EmptyThread } from "./EmptyThread";
import {
  formatDayLabel,
  formatPresenceLabel,
  getConversationContext,
} from "./formatters";
import { MessageBubble } from "./MessageBubble";

type ConversationThreadProps = {
  currentUserId: number;
  activeConversation: ChatConversationSummary | null;
  messages: ChatMessage[];
  messagesLoading: boolean;
  hasOlderMessages: boolean;
  loadingOlder: boolean;
  loadOlderMessages: () => Promise<unknown>;
  sendMessage: (input: {
    content: string;
    mediaUrl?: string;
    messageType?: "text" | "image";
  }) => Promise<unknown>;
  sendingMessage: boolean;
  uploadImage: (file: File) => Promise<string>;
  uploadingImage: boolean;
  mobileConversationOpen: boolean;
  onCloseMobileConversation: () => void;
};

export function ConversationThread({
  currentUserId,
  activeConversation,
  messages,
  messagesLoading,
  hasOlderMessages,
  loadingOlder,
  loadOlderMessages,
  sendMessage,
  sendingMessage,
  uploadImage,
  uploadingImage,
  mobileConversationOpen,
  onCloseMobileConversation,
}: ConversationThreadProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const bottomAnchorRef = useRef<HTMLDivElement | null>(null);
  const shouldStickToBottomRef = useRef(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!scrollContainerRef.current || !shouldStickToBottomRef.current) {
      return;
    }

    bottomAnchorRef.current?.scrollIntoView({
      block: "end",
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeConversation?.id, messages, reduceMotion]);

  const handleScroll = () => {
    const element = scrollContainerRef.current;
    if (!element) {
      return;
    }

    const distanceFromBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight;

    shouldStickToBottomRef.current = distanceFromBottom < 96;
  };

  return (
    <section
      className={cn(
        "min-w-0 flex-1 flex-col overflow-hidden bg-[#f5f0eb]",
        mobileConversationOpen ? "flex" : "hidden md:flex",
      )}
    >
      {!activeConversation ? (
        <EmptyThread />
      ) : (
        <>
          <header className="shrink-0 border-b border-[#ede3da] bg-[#fffdfb] px-4 py-4 md:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={onCloseMobileConversation}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f1e2d8] bg-[#fff7f1] text-[#bf7242] md:hidden"
                  aria-label="Retour à la liste"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="relative shrink-0">
                  <img
                    src={getChatUserAvatarUrl(activeConversation.counterpart)}
                    alt={getConversationTitle(activeConversation)}
                    className="h-11 w-11 rounded-full object-cover md:h-12 md:w-12 lg:h-13 lg:w-13"
                  />
                  {activeConversation.presence?.is_online ? (
                    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#39b36b]" />
                  ) : null}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="truncate text-[17px] font-bold text-[#221712] md:text-[18px]">
                      {getConversationTitle(activeConversation)}
                    </h2>
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#3f82ff] text-[10px] font-bold text-[#3f82ff] md:h-5 md:w-5 md:text-[11px]">
                      ✓
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[13px] md:text-[14px]">
                    <span
                      className={cn(
                        "font-medium",
                        activeConversation.presence?.is_online
                          ? "text-[#2a8c52]"
                          : "text-[#9a7965]",
                      )}
                    >
                      {formatPresenceLabel(activeConversation.presence)}
                    </span>
                    <span className="text-[#d1b9a9]">•</span>
                    <span className="truncate text-[#a77755]">
                      {getConversationContext(activeConversation)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-3">
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#ff6a00] transition hover:bg-[#fff3eb] md:h-10 md:w-10"
                  aria-label="Appeler"
                >
                  <Phone className="h-4 w-4 md:h-5 md:w-5" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#af7144] transition hover:bg-[#fff3eb] md:h-10 md:w-10"
                  aria-label="Informations"
                >
                  <Info className="h-4 w-4 md:h-5 md:w-5" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#af7144] transition hover:bg-[#fff3eb] md:h-10 md:w-10"
                  aria-label="Plus d'actions"
                >
                  <MoreVertical className="h-4 w-4 md:h-5 md:w-5" />
                </button>
              </div>
            </div>
          </header>

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="min-h-0 flex-1 overflow-y-auto bg-[#f5f0eb] px-4 py-5 md:px-8 md:py-6 lg:px-12 xl:px-14"
          >
            {messagesLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className={cn(
                      "h-18 w-56 animate-pulse rounded-[18px] bg-white/70",
                      index % 2 === 0 ? "" : "ml-auto",
                    )}
                  />
                ))}
              </div>
            ) : (
              <>
                {hasOlderMessages ? (
                  <div className="mb-6 flex justify-center">
                    <button
                      type="button"
                      disabled={loadingOlder}
                      onClick={() => void loadOlderMessages()}
                      className="inline-flex items-center gap-2 rounded-full border border-[#ecdccf] bg-white px-4 py-2 text-sm font-medium text-[#8a6d59] transition hover:bg-[#fff7f1] disabled:cursor-wait disabled:opacity-70"
                    >
                      {loadingOlder ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      ) : null}
                      Charger les anciens messages
                    </button>
                  </div>
                ) : null}

                <AnimatePresence initial={false}>
                  <motion.div layout className="space-y-6">
                    {messages.map((message, index) => {
                      const previousMessage = messages[index - 1];
                      const dayKey = new Date(
                        message.created_at * 1000,
                      ).toDateString();
                      const shouldShowDay =
                        !previousMessage ||
                        new Date(
                          previousMessage.created_at * 1000,
                        ).toDateString() !== dayKey;

                      const own = isOwnMessage(message, currentUserId);
                      const showAvatar =
                        !previousMessage ||
                        isOwnMessage(previousMessage, currentUserId) !== own ||
                        previousMessage.sender_id !== message.sender_id;

                      return (
                        <motion.div
                          key={message.id}
                          layout
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, y: 18, scale: 0.985 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            reduceMotion
                              ? undefined
                              : { opacity: 0, y: -10, scale: 0.985 }
                          }
                          transition={{
                            duration: reduceMotion ? 0 : 0.24,
                            ease: "easeOut",
                          }}
                          className="space-y-2"
                        >
                          {shouldShowDay ? (
                            <div className="flex justify-center">
                              <span className="rounded-full bg-[#e8e5e6] px-5 py-2 text-[13px] font-medium text-[#ae7449] md:text-[14px]">
                                {formatDayLabel(message.created_at)}
                              </span>
                            </div>
                          ) : null}

                          <MessageBubble
                            message={message}
                            own={own}
                            showAvatar={showAvatar}
                          />
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>

                <div ref={bottomAnchorRef} />
              </>
            )}
          </div>

          <ChatComposer
            key={activeConversation.id}
            sendMessage={sendMessage}
            sendingMessage={sendingMessage}
            uploadImage={uploadImage}
            uploadingImage={uploadingImage}
            onMessageSent={() => {
              shouldStickToBottomRef.current = true;
            }}
          />
        </>
      )}
    </section>
  );
}
