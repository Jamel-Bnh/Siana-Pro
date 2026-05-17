"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Info, LoaderCircle, MoreVertical } from "lucide-react";

import {
  getChatUserAvatarUrl,
  getConversationTitle,
  isOwnMessage,
} from "@/lib/chat/helpers";
import { cn } from "@/lib/utils";
import type { ChatConversationSummary, ChatMessage } from "@/types/chat";
import { ChatComposer } from "./ChatComposer";
import { EmptyThread } from "./EmptyThread";
import {
  formatDayLabel,
  formatPresenceLabel,
  getConversationContext,
} from "../formatters";
import { MessageBubble } from "./MessageBubble";

const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;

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
        "min-w-0 flex-1 flex-col overflow-hidden bg-[#eef4ff]",
        mobileConversationOpen ? "flex" : "hidden md:flex",
      )}
    >
      {!activeConversation ? (
        <EmptyThread />
      ) : (
        <>
          <motion.header
            key={`header-${activeConversation.id}`}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.34,
              ease: EASE_SMOOTH,
            }}
            className="relative shrink-0 overflow-hidden border-b border-[#dce7fb] bg-white px-2.5 py-2 md:px-3 md:py-3 lg:px-4"
          >
            <div className="flex items-center justify-between gap-2.5">
              <motion.div
                className="flex min-w-0 items-center gap-2"
                transition={{
                  duration: reduceMotion ? 0 : 0.22,
                  ease: "easeOut",
                }}
              >
                <motion.button
                  type="button"
                  onClick={onCloseMobileConversation}
                  whileHover={reduceMotion ? undefined : { opacity: 0.78 }}
                  whileTap={reduceMotion ? undefined : { opacity: 0.65 }}
                  style={{
                    borderColor: "var(--chat-accent-soft-border)",
                    backgroundColor: "var(--chat-accent-soft-bg)",
                    color: "var(--chat-accent-soft-text)",
                  }}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border md:hidden"
                  aria-label="Retour à la liste"
                >
                  <ArrowLeft className="h-3 w-3" />
                </motion.button>

                <motion.div
                  className="relative shrink-0"
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                    ease: "easeOut",
                  }}
                >
                  <motion.img
                    src={getChatUserAvatarUrl(activeConversation.counterpart)}
                    alt={getConversationTitle(activeConversation)}
                    className="h-9 w-9 rounded-full cursor-pointer object-cover md:h-12 md:w-12"
                    whileHover={reduceMotion ? undefined : { opacity: 0.92 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.18,
                      ease: EASE_SMOOTH,
                    }}
                  />
                  {activeConversation.presence?.is_online ? (
                    <motion.span
                      animate={
                        reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }
                      }
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full border border-white bg-[#39b36b]"
                    />
                  ) : null}
                </motion.div>

                <motion.div
                  className="min-w-0"
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                    ease: "easeOut",
                  }}
                >
                  <div className="flex items-center cursor-pointer ">
                    <h2 className="truncate text-[14px] font-semibold text-[#1f3d7a] md:text-[16px] max-w-[55vw]">
                      {getConversationTitle(activeConversation)}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-1 leading-none text-[10px] md:text-[12px]">
                    <span
                      className={cn(
                        "font-medium",
                        activeConversation.presence?.is_online
                          ? "text-[#2a8c52]"
                          : "text-[#7b8fb8]",
                      )}
                    >
                      {formatPresenceLabel(activeConversation.presence)}
                    </span>
                    <span className="text-[#c2d3f1]">•</span>
                    <span
                      style={{ color: "var(--chat-accent-soft-text)" }}
                      className="truncate"
                    >
                      {getConversationContext(activeConversation)}
                    </span>
                  </div>
                </motion.div>
              </motion.div>

              <div className="flex items-center gap-1 md:gap-1.5">
                <motion.button
                  type="button"
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          opacity: 0.85,
                          backgroundColor: "var(--chat-accent-soft-bg)",
                          boxShadow:
                            "0 14px 26px -24px var(--chat-accent-glow)",
                        }
                  }
                  whileTap={reduceMotion ? undefined : { opacity: 0.62 }}
                  style={{ color: "var(--chat-accent-soft-text)" }}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-transparent transition md:h-8 md:w-8"
                  aria-label="Informations"
                >
                  <Info className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          opacity: 0.85,
                          backgroundColor: "var(--chat-accent-soft-bg)",
                          boxShadow:
                            "0 14px 26px -24px var(--chat-accent-glow)",
                        }
                  }
                  whileTap={reduceMotion ? undefined : { opacity: 0.62 }}
                  style={{ color: "var(--chat-accent-soft-text)" }}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-transparent transition md:h-8 md:w-8"
                  aria-label="Plus d'actions"
                >
                  <MoreVertical className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.4, 0.85, 0.4],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--chat-accent) 50%, transparent 100%)",
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
            />
          </motion.header>

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="min-h-0 flex-1 overflow-y-auto bg-white px-2 py-2 md:px-4 md:py-4 lg:px-6 xl:px-7"
          >
            {messagesLoading ? (
              <div className="space-y-2.5">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    style={{
                      backgroundColor:
                        index % 2 === 0
                          ? "var(--chat-skeleton-base)"
                          : "var(--chat-skeleton-highlight)",
                    }}
                    className={cn(
                      "h-13 max-w-[72%] sm:w-48 w-full skeleton-alive rounded-2xl",
                      index % 2 === 0 ? "" : "ml-auto",
                    )}
                  />
                ))}
              </div>
            ) : (
              <>
                {hasOlderMessages ? (
                  <div className="mb-3 flex justify-center">
                    <motion.button
                      type="button"
                      disabled={loadingOlder}
                      onClick={() => void loadOlderMessages()}
                      whileHover={
                        reduceMotion || loadingOlder
                          ? undefined
                          : { opacity: 0.84 }
                      }
                      whileTap={
                        reduceMotion || loadingOlder
                          ? undefined
                          : { opacity: 0.7 }
                      }
                      style={{
                        borderColor: "var(--chat-accent-soft-border)",
                        color: "var(--chat-accent-soft-text)",
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border bg-white px-2.5 py-1 text-[11px] font-medium transition hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
                    >
                      {loadingOlder ? (
                        <LoaderCircle className="h-3 w-3 animate-spin" />
                      ) : null}
                      Charger les anciens messages
                    </motion.button>
                  </div>
                ) : null}

                <AnimatePresence initial={false}>
                  <motion.div className="space-y-4">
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
                          key={`${message.id}-${message.sender_id}-${message.created_at}-${index}`}
                          initial={reduceMotion ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={reduceMotion ? undefined : { opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.28,
                            ease: EASE_SMOOTH,
                          }}
                          className="space-y-2"
                        >
                          {shouldShowDay ? (
                            <div className="flex justify-center">
                              <span
                                style={{
                                  backgroundColor: "var(--chat-accent-soft-bg)",
                                  color: "var(--chat-accent-soft-text)",
                                }}
                                className="rounded-full px-3 py-1 text-[11px] font-medium md:text-[12px]"
                              >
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

                <AnimatePresence initial={false}>
                  {sendingMessage ? (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.24,
                        ease: EASE_SMOOTH,
                      }}
                      className="mt-3 flex justify-end"
                    >
                      <div
                        style={{
                          borderColor: "var(--chat-accent-soft-border)",
                          color: "var(--chat-accent-soft-text)",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border bg-white/90 px-2.5 py-1 text-[10px] font-medium shadow-[0_16px_30px_-26px_rgba(38,25,18,0.45)]"
                      >
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            style={{ backgroundColor: "var(--chat-accent)" }}
                            className="h-1.5 w-1.5 rounded-full"
                            animate={
                              reduceMotion
                                ? undefined
                                : { opacity: [0.25, 1, 0.25] }
                            }
                            transition={
                              reduceMotion
                                ? undefined
                                : {
                                    duration: 0.95,
                                    repeat: Infinity,
                                    delay: dot * 0.15,
                                    ease: "easeInOut",
                                  }
                            }
                          />
                        ))}
                        <span>Envoi...</span>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div ref={bottomAnchorRef} />
              </>
            )}
          </div>

          <ChatComposer
            key={`composer-${activeConversation.id}`}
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
