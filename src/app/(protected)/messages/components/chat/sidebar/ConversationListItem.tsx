"use client";

/* eslint-disable @next/next/no-img-element */

import { motion, useReducedMotion, type Variants } from "framer-motion";

import { getChatUserAvatarUrl, getConversationTitle } from "@/lib/chat/helpers";
import { cn } from "@/lib/utils";
import type { ChatConversationSummary } from "@/types/chat";
import { formatConversationTime, getConversationContext } from "../formatters";
import Image from "next/image";

const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;

const itemVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.32,
      ease: EASE_SMOOTH,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.18,
      ease: EASE_SMOOTH,
    },
  },
};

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
      type="button"
      onClick={onSelect}
      variants={itemVariants}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      exit={reduceMotion ? undefined : "exit"}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_SMOOTH }}
      style={
        isActive
          ? {
              borderColor: "var(--chat-accent-soft-border)",
              backgroundColor: "var(--chat-accent-soft-bg)",
              boxShadow: "0 18px 38px -30px var(--chat-accent-glow)",
            }
          : undefined
      }
      whileHover={
        reduceMotion
          ? undefined
          : {
              opacity: 0.98,
            }
      }
      whileTap={reduceMotion ? undefined : { opacity: 0.86 }}
      className={cn(
        "flex w-full h-[84px] cursor-pointer items-start gap-2 rounded-md border px-2.5 py-1.5 text-left transition-[border-color,background-color,box-shadow] md:gap-2.5 md:px-2.5 md:py-2",
        isActive
          ? ""
          : "border-transparent bg-transparent hover:border-[#f2e7dd] hover:bg-[#fffdfb] hover:shadow-[0_16px_32px_-28px_rgba(52,30,17,0.45)]",
      )}
    >
      <div className="shrink-0">
        <Image
          src={avatarUrl}
          alt={title}
          height={40}
          width={40}
          className="h-10 w-10 rounded-full border border-[#e6ddd5] object-cover md:h-10 md:w-10"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2.5">
          <p className="truncate text-[13px] font-bold leading-5 text-[#241915] md:text-[14px]">
            {title}
          </p>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <span
              style={isActive ? { color: "var(--chat-accent)" } : undefined}
              className="text-[10px] font-medium text-[#9b826d] md:text-[11px]"
            >
              {formatConversationTime(conversation.last_message_at)}
            </span>
            {conversation.unread_count > 0 ? (
              <motion.span
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: [0.72, 1, 0.72],
                      }
                }
                transition={{
                  duration: reduceMotion ? 0 : 1.9,
                  ease: "easeInOut",
                  repeat: reduceMotion ? 0 : Infinity,
                }}
                style={{ backgroundColor: "var(--chat-accent)" }}
                className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[8px] font-bold text-white md:h-5 md:min-w-5 md:text-[9px]"
              >
                {conversation.unread_count}
              </motion.span>
            ) : null}
          </div>
        </div>

        <p className="mt-0.5 truncate pr-2 text-[12px] leading-5 text-[#5b4436] md:text-[13px]">
          {preview}
        </p>

        <div
          style={{ color: "var(--chat-accent-soft-text)" }}
          className="mt-0.5 flex items-center gap-1 text-[10px] md:gap-1.5 md:text-[11px]"
        >
          {conversation.presence?.is_online ? (
            <motion.span
              initial={false}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.5, 1, 0.5],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 1.7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="h-2 w-2 rounded-full border border-white bg-[#0bcf64]"
            />
          ) : null}
          <span className="truncate">{context}</span>
        </div>
      </div>
    </motion.button>
  );
}
