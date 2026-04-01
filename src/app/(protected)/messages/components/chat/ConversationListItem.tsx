"use client";

/* eslint-disable @next/next/no-img-element */

import { motion, useReducedMotion } from "framer-motion";

import {
  getChatUserAvatarUrl,
  getConversationTitle,
} from "@/lib/chat/helpers";
import { cn } from "@/lib/utils";
import type { ChatConversationSummary } from "@/types/chat";
import {
  formatConversationTime,
  getConversationContext,
} from "./formatters";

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
        "flex w-full items-start gap-2.5 rounded-3xl border px-3 py-2 text-left transition-colors md:gap-3 md:px-3 md:py-2.5",
        isActive
          ? "border-[#f5c4a4] bg-[#fff8f3]"
          : "border-transparent bg-transparent hover:border-[#f2e7dd] hover:bg-[#fffdfb]",
      )}
    >
      <div className="shrink-0">
        <img
          src={avatarUrl}
          alt={title}
          className="h-10.5 w-10.5 rounded-full border border-[#e6ddd5] object-cover md:h-11 md:w-11"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2.5">
          <p className="truncate text-[14px] font-bold leading-5 text-[#241915] md:text-[15px]">
            {title}
          </p>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <span
              className={cn(
                "text-[11px] font-medium md:text-[12px]",
                isActive ? "text-[#f16823]" : "text-[#9b826d]",
              )}
            >
              {formatConversationTime(conversation.last_message_at)}
            </span>
            {conversation.unread_count > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff6a00] px-1 text-[9px] font-bold text-white md:h-5.5 md:min-w-5.5 md:text-[10px]">
                {conversation.unread_count}
              </span>
            ) : null}
          </div>
        </div>

        <p className="mt-0.5 truncate pr-2 text-[13px] leading-5 text-[#5b4436] md:text-[14px]">
          {preview}
        </p>

        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#d76b20] md:gap-2 md:text-[12px]">
          {conversation.presence?.is_online ? (
            <span className="h-2.5 w-2.5 rounded-full border-2 border-white bg-[#0bcf64]" />
          ) : null}
          <span className="truncate">{context}</span>
        </div>
      </div>
    </motion.button>
  );
}
