"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LoaderCircle, Search } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ChatConversationSummary } from "@/types/chat";
import { ConversationListItem } from "./ConversationListItem";
import { EmptyInbox } from "./EmptyInbox";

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
  return (
    <aside
      className={cn(
        "flex w-full shrink-0 flex-col border-r border-[#ede3da] bg-[#fffdfb] md:w-97.5 lg:w-105 xl:w-110",
        mobileConversationOpen ? "hidden md:flex" : "flex",
      )}
    >
      <div className="border-b border-[#f1e7df] px-4 pb-4 pt-4 md:px-5 md:pb-5 md:pt-5 lg:px-6">
        <h1 className="text-[24px] font-extrabold tracking-[-0.04em] text-[#221712] md:text-[26px]">
          Vos Discussions
        </h1>

        <div className="relative mt-3 md:mt-4">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#b47145] md:h-5 md:w-5" />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Rechercher un artisan..."
            className="h-11 w-full rounded-2xl border border-[#f2ebe3] bg-[#fbf7f4] pl-10 pr-3 text-[14px] text-[#2c211c] placeholder:text-[#b67447] md:h-12 md:pl-11 md:pr-4 md:text-[15px]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 py-2.5 md:px-3 md:py-3">
        {creatingConversation ? (
          <div className="mx-1 mb-2 flex items-center gap-2 rounded-2xl border border-[#f1e2d8] bg-white px-3 py-2 text-xs text-[#7f5f4d]">
            <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[#f06924]" />
            Ouverture de la conversation...
          </div>
        ) : null}

        {conversationsLoading ? (
          <div className="space-y-1.5">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="mx-1 h-16 animate-pulse rounded-2xl bg-[#f5ede7]"
              />
            ))}
          </div>
        ) : conversations.length === 0 ? (
          <EmptyInbox />
        ) : (
          <AnimatePresence initial={false}>
            <motion.div layout className="space-y-2">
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
