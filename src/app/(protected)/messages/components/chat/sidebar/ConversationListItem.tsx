"use client";

/* eslint-disable @next/next/no-img-element */

import { motion, useReducedMotion } from "framer-motion";

import { getChatUserAvatarUrl, getConversationTitle } from "@/lib/chat/helpers";
import { cn } from "@/lib/utils";
import type { ChatConversationSummary } from "@/types/chat";
import { formatConversationTime, getConversationContext } from "../formatters";

type ConversationListItemProps = {
  conversation: ChatConversationSummary;
  isActive: boolean;
  onSelect: () => void;
};

export function ConversationListItem({
  conversation,
  isActive,
  onSelect,
}: ConversationListItemProps) {
  const reduceMotion = useReducedMotion();
  const avatarUrl = getChatUserAvatarUrl(conversation.counterpart);
  const title = getConversationTitle(conversation);
  const context = getConversationContext(conversation);
  const preview =
    conversation.last_message_preview || "Aucun message pour l'instant";

  return (
    <motion.button
      layout
      type="button"
      onClick={onSelect}
      initial={reduceMotion ? false : { opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
      transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
      className={cn(
        "flex w-full items-start gap-2 rounded-2xl border px-2.5 py-1.5 text-left transition-colors md:gap-2.5 md:px-2.5 md:py-2",
        isActive
          ? "border-[#f5c4a4] bg-[#fff8f3]"
          : "border-transparent bg-transparent hover:border-[#f2e7dd] hover:bg-[#fffdfb]",
      )}
    >
      <div className="shrink-0">
        <img
          src={avatarUrl}
          alt={title}
          className="h-9 w-9 rounded-full border border-[#e6ddd5] object-cover md:h-10 md:w-10"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2.5">
          <p className="truncate text-[13px] font-bold leading-5 text-[#241915] md:text-[14px]">
            {title}
          </p>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <span
              className={cn(
                "text-[10px] font-medium md:text-[11px]",
                isActive ? "text-[#f16823]" : "text-[#9b826d]",
              )}
            >
              {formatConversationTime(conversation.last_message_at)}
            </span>
            {conversation.unread_count > 0 ? (
              <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#ff6a00] px-1 text-[8px] font-bold text-white md:h-5 md:min-w-5 md:text-[9px]">
                {conversation.unread_count}
              </span>
            ) : null}
          </div>
        </div>

        <p className="mt-0.5 truncate pr-2 text-[12px] leading-5 text-[#5b4436] md:text-[13px]">
          {preview}
        </p>

        <div className="mt-0.5 flex items-center gap-1 text-[10px] text-[#d76b20] md:gap-1.5 md:text-[11px]">
          {conversation.presence?.is_online ? (
            <span className="h-2 w-2 rounded-full border border-white bg-[#0bcf64]" />
          ) : null}
          <span className="truncate">{context}</span>
        </div>
      </div>
    </motion.button>
  );
}
