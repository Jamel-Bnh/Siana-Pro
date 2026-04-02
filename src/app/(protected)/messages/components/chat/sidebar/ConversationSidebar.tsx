"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { LoaderCircle, Search } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ChatConversationSummary } from "@/types/chat";
import { ConversationListItem } from "./ConversationListItem";
import { EmptyInbox } from "./EmptyInbox";

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
};

type ConversationSidebarProps = {
  searchValue: string;
  setSearchValue: (value: string) => void;
  conversations: ChatConversationSummary[];
  conversationsLoading: boolean;
  creatingConversation: boolean;
  activeConversationId: number | null;
  mobileConversationOpen: boolean;
  onSelectConversation: (conversation: ChatConversationSummary) => void;
};

export function ConversationSidebar({
  searchValue,
  setSearchValue,
  conversations,
  conversationsLoading,
  creatingConversation,
  activeConversationId,
  mobileConversationOpen,
  onSelectConversation,
}: ConversationSidebarProps) {
  const reduceMotion = useReducedMotion();

  return (
    <aside
      className={cn(
        "flex w-full shrink-0 flex-col border-r border-[#dce7fb] bg-white md:w-97.5 lg:w-105 xl:w-110",
        mobileConversationOpen ? "hidden md:flex" : "flex",
      )}
    >
      <div className="border-b border-[#e3ecfb] px-4 pb-4 pt-4 md:px-5 md:pb-5 md:pt-5 lg:px-6">
        <h1 className="text-[24px] font-extrabold tracking-[-0.04em] text-[#1f3d7a] md:text-[26px]">
          Vos Discussions
        </h1>

        <div className="relative mt-3 md:mt-4">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 md:h-5 md:w-5"
            style={{ color: "var(--chat-accent-soft-text)" }}
          />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Rechercher un artisan..."
            className="h-11 w-full cursor-text rounded-2xl border border-[#dce7fb] bg-white pl-10 pr-3 text-[14px] text-[#1d2f56] transition-[border-color,box-shadow] outline-none placeholder:text-[#7f92ba] focus:border-[#b8ccf1] focus:shadow-[0_16px_34px_-28px_rgba(28,95,212,0.28)] md:h-12 md:pl-11 md:pr-4 md:text-[15px]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 py-2.5 md:px-3 md:py-3">
        {creatingConversation ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mx-1 mb-2 flex items-center gap-2 rounded-2xl border border-[#dce7fb] bg-white px-3 py-2 text-xs text-[#5e729c]"
          >
            <LoaderCircle
              className="h-3.5 w-3.5 animate-spin"
              style={{ color: "var(--chat-accent)" }}
            />
            Ouverture de la conversation...
          </motion.div>
        ) : null}

        {conversationsLoading ? (
          <div className="space-y-1.5">
            {Array.from({ length: 6 }).map((_, index) => (
              <motion.div
                key={index}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: [0.45, 0.9, 0.45],
                      }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : {
                        duration: 1.35,
                        repeat: Infinity,
                        delay: index * 0.08,
                        ease: "easeInOut",
                      }
                }
                style={{
                  backgroundColor:
                    index % 2 === 0
                      ? "var(--chat-skeleton-base)"
                      : "var(--chat-skeleton-highlight)",
                }}
                className="mx-1 h-16 rounded-2xl"
              />
            ))}
          </div>
        ) : conversations.length === 0 ? (
          <EmptyInbox />
        ) : (
          <AnimatePresence initial={false}>
            <motion.div
              layout
              className="space-y-2"
              variants={listVariants}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
            >
              {conversations.map((conversation) => (
                <ConversationListItem
                  key={conversation.id}
                  conversation={conversation}
                  isActive={conversation.id === activeConversationId}
                  onSelect={() => onSelectConversation(conversation)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </aside>
  );
}
