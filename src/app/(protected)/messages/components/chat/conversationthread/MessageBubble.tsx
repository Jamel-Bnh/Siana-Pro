"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCheck, LoaderCircle } from "lucide-react";

import {
  getChatUserAvatarUrl,
  getChatUserDisplayName,
  resolveChatMediaUrl,
} from "@/lib/chat/helpers";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types/chat";
import { formatMessageTime } from "../formatters";

type MessageBubbleProps = {
  message: ChatMessage;
  own: boolean;
  showAvatar: boolean;
};

export function MessageBubble({
  message,
  own,
  showAvatar,
}: MessageBubbleProps) {
  const reduceMotion = useReducedMotion();
  const avatarUrl = getChatUserAvatarUrl(message.sender);
  const displayName = getChatUserDisplayName(message.sender);
  const hasImage = Boolean(message.media_url);
  const isSending = message.local_status === "sending";

  return (
    <div className={cn("flex w-full", own ? "justify-end" : "justify-start")}>
      <motion.div
        className={cn(
          "flex max-w-[84%] items-end gap-2 md:max-w-[68%]",
          own ? "flex-row-reverse" : "flex-row",
        )}
        whileHover={
          reduceMotion
            ? undefined
            : {
                opacity: 0.97,
              }
        }
        transition={{
          duration: reduceMotion ? 0 : 0.18,
          ease: "easeOut",
        }}
      >
        {showAvatar ? (
          <motion.img
            src={avatarUrl}
            alt={displayName}
            className="h-6 w-6 shrink-0 rounded-full object-cover"
            whileHover={reduceMotion ? undefined : { opacity: 0.88 }}
            transition={{
              duration: reduceMotion ? 0 : 0.18,
              ease: "easeOut",
            }}
          />
        ) : (
          <div className="h-6 w-6 shrink-0" />
        )}

        <motion.div
          className={cn("min-w-0", own ? "text-right" : "text-left")}
          transition={{
            duration: reduceMotion ? 0 : 0.18,
            ease: "easeOut",
          }}
        >
          <motion.div
            style={
              own
                ? {
                    backgroundColor: "var(--chat-accent)",
                  }
                : undefined
            }
            className={cn(
              "rounded-xl px-3.5 py-2 transition-shadow",
              own
                ? "rounded-br-sm text-white"
                : "rounded-bl-sm border border-[#eee4db] bg-white text-[#2b1f19] shadow-[0_2px_8px_rgba(38,25,18,0.06)]",
            )}
            whileHover={
              reduceMotion
                ? undefined
                : {
                    boxShadow: own
                      ? "0 18px 34px -26px var(--chat-accent-glow-strong)"
                      : "0 18px 36px -28px rgba(38, 25, 18, 0.24)",
                  }
            }
          >
            {hasImage ? (
              <div className="overflow-hidden rounded-xl bg-black/10">
                <motion.img
                  src={resolveChatMediaUrl(message.media_url)}
                  alt={message.content || "Image envoyée"}
                  className="max-h-64 w-full object-cover"
                  whileHover={reduceMotion ? undefined : { opacity: 0.94 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.24,
                    ease: "easeOut",
                  }}
                />
              </div>
            ) : null}

            {message.content ? (
              <p
                className={cn(
                  "text-[13px] leading-5 md:text-[14px]",
                  hasImage ? "mt-2" : "",
                )}
              >
                {message.content}
              </p>
            ) : null}
          </motion.div>

          <div
            style={{ color: "var(--chat-accent-muted)" }}
            className={cn(
              "mt-0.5 flex items-center gap-1 px-1 text-[9px]",
              own ? "justify-end" : "justify-start",
            )}
          >
            <span>{formatMessageTime(message.created_at)}</span>
            {own && isSending ? (
              <>
                <LoaderCircle className="h-3 w-3 animate-spin" />
                <span>Envoi...</span>
              </>
            ) : own ? (
              <CheckCheck className="h-3 w-3" />
            ) : null}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
