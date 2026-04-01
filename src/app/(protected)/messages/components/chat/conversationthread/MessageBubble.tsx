"use client";

/* eslint-disable @next/next/no-img-element */

import { CheckCheck } from "lucide-react";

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
  const avatarUrl = getChatUserAvatarUrl(message.sender);
  const displayName = getChatUserDisplayName(message.sender);
  const hasImage = Boolean(message.media_url);

  return (
    <div className={cn("flex w-full", own ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "flex max-w-[84%] items-end gap-2 md:max-w-[68%]",
          own ? "flex-row-reverse" : "flex-row",
        )}
      >
        {showAvatar ? (
          <img
            src={avatarUrl}
            alt={displayName}
            className="h-6 w-6 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="h-6 w-6 shrink-0" />
        )}

        <div className={cn("min-w-0", own ? "text-right" : "text-left")}>
          <div
            className={cn(
              "rounded-xl px-3.5 py-2",
              own
                ? "rounded-br-sm bg-[#ff6908] text-white"
                : "rounded-bl-sm border border-[#eee4db] bg-white text-[#2b1f19] shadow-[0_2px_8px_rgba(38,25,18,0.06)]",
            )}
          >
            {hasImage ? (
              <div className="overflow-hidden rounded-xl bg-black/10">
                <img
                  src={resolveChatMediaUrl(message.media_url)}
                  alt={message.content || "Image envoyée"}
                  className="max-h-64 w-full object-cover"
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
          </div>

          <div
            className={cn(
              "mt-0.5 flex items-center gap-1 px-1 text-[9px] text-[#bf7d55]",
              own ? "justify-end" : "justify-start",
            )}
          >
            <span>{formatMessageTime(message.created_at)}</span>
            {own ? <CheckCheck className="h-3 w-3" /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
