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
      <div className="border-b border-[#f1e7df] px-5 pb-5 pt-6 md:px-6 md:pb-6 md:pt-7 lg:px-7">
        <h1 className="text-[28px] font-extrabold tracking-[-0.04em] text-[#221712] md:text-[30px]">
          Vos Discussions
        </h1>

        <div className="relative mt-5 md:mt-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#b47145] md:left-4.5 md:h-5.5 md:w-5.5" />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Rechercher un artisan..."
            className="h-12.5 w-full rounded-3xl border border-[#f2ebe3] bg-[#fbf7f4] pl-12 pr-4 text-[15px] text-[#2c211c] placeholder:text-[#b67447] md:h-13 md:rounded-3xl md:pl-13 md:pr-5 md:text-[16px]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 md:px-4">
        {creatingConversation ? (
          <div className="mx-1 mb-3 flex items-center gap-3 rounded-3xl border border-[#f1e2d8] bg-white px-4 py-3 text-sm text-[#7f5f4d]">
            <LoaderCircle className="h-4 w-4 animate-spin text-[#f06924]" />
            Ouverture de la conversation...
          </div>
        ) : null}

        {conversationsLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="mx-1 h-20 animate-pulse rounded-3xl bg-[#f5ede7]"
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
