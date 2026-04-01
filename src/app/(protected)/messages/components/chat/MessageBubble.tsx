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
import { formatMessageTime } from "./formatters";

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
          "flex max-w-[90%] items-end gap-3 md:max-w-[76%]",
          own ? "flex-row-reverse" : "flex-row",
        )}
      >
        {showAvatar ? (
          <img
            src={avatarUrl}
            alt={displayName}
            className="h-8 w-8 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="h-8 w-8 shrink-0" />
        )}

        <div className={cn("min-w-0", own ? "text-right" : "text-left")}>
          <div
            className={cn(
              "rounded-[18px] px-5 py-4",
              own
                ? "rounded-br-[8px] bg-[#ff6908] text-white"
                : "rounded-bl-[8px] border border-[#eee4db] bg-white text-[#2b1f19] shadow-[0_2px_8px_rgba(38,25,18,0.06)]",
            )}
          >
            {hasImage ? (
              <div className="overflow-hidden rounded-[12px] bg-black/10">
                <img
                  src={resolveChatMediaUrl(message.media_url)}
                  alt={message.content || "Image envoyée"}
                  className="max-h-[18rem] w-full object-cover"
                />
              </div>
            ) : null}

            {message.content ? (
              <p
                className={cn("text-[16px] leading-7", hasImage ? "mt-3" : "")}
              >
                {message.content}
              </p>
            ) : null}
          </div>

          <div
            className={cn(
              "mt-1 flex items-center gap-1.5 px-1 text-[11px] text-[#bf7d55]",
              own ? "justify-end" : "justify-start",
            )}
          >
            <span>{formatMessageTime(message.created_at)}</span>
            {own ? <CheckCheck className="h-3.5 w-3.5" /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
