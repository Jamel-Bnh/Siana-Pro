import { api } from "@/lib/constants";
import type {
  ChatConversationSummary,
  ChatMessage,
  ChatMessageReceipt,
  ChatPresence,
  ChatUserBrief,
} from "@/types/chat";

const READABLE_ACCESS_TOKEN_COOKIE = "access_token_readable";

function pickFirst(...values: Array<string | null | undefined>) {
  return values
    .find((value) => typeof value === "string" && value.trim().length > 0)
    ?.trim();
}

function toAbsoluteUrl(value: string) {
  if (!value) {
    return "";
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.startsWith("/")) {
    return `${api.replace(/\/$/, "")}${value}`;
  }

  return value;
}

export function getBrowserAccessToken() {
  if (typeof document === "undefined" || !document.cookie) {
    return null;
  }

  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const [rawName, ...rawValue] = cookie.trim().split("=");
    if (rawName !== READABLE_ACCESS_TOKEN_COOKIE) {
      continue;
    }

    const value = rawValue.join("=");
    if (!value) {
      return null;
    }

    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }

  return null;
}

export function buildChatWebSocketUrl(token: string) {
  const url = new URL("/ws/chat", api);
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  url.searchParams.set("token", token);
  return url.toString();
}

export function getChatUserDisplayName(user?: Partial<ChatUserBrief> | null) {
  return pickFirst(user?.names, user?.username) ?? "Utilisateur";
}

export function getChatUserAvatarUrl(user?: Partial<ChatUserBrief> | null) {
  const avatar = pickFirst(user?.avatar);
  if (avatar) {
    return toAbsoluteUrl(avatar);
  }

  const seed = encodeURIComponent(getChatUserDisplayName(user));
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}`;
}

export function resolveChatMediaUrl(value?: string | null) {
  return toAbsoluteUrl(value?.trim() ?? "");
}

export function getMessagePreview(message?: ChatMessage | null) {
  if (!message) {
    return "";
  }

  const content = message.content?.trim();
  if (content) {
    return content.length > 80 ? `${content.slice(0, 77)}...` : content;
  }

  if (message.media_url && message.type === "image") {
    return "Image";
  }

  if (message.media_url) {
    return "Pièce jointe";
  }

  return message.type;
}

export function getConversationTitle(conversation?: ChatConversationSummary | null) {
  return getChatUserDisplayName(conversation?.counterpart);
}

export function getConversationActivityAt(conversation: ChatConversationSummary) {
  return (
    conversation.last_message_at ||
    conversation.last_message?.created_at ||
    conversation.updated_at ||
    conversation.created_at ||
    0
  );
}

export function sortConversations(conversations: ChatConversationSummary[]) {
  return [...conversations].sort((left, right) => {
    const leftAt = getConversationActivityAt(left);
    const rightAt = getConversationActivityAt(right);
    if (leftAt !== rightAt) {
      return rightAt - leftAt;
    }
    return right.id - left.id;
  });
}

export function upsertConversation(
  conversations: ChatConversationSummary[],
  incoming: ChatConversationSummary,
) {
  const filtered = conversations.filter(
    (conversation) => conversation.id !== incoming.id,
  );
  return [incoming, ...filtered];
}

export function mergeMessages(...groups: ChatMessage[][]) {
  const byId = new Map<number, ChatMessage>();

  for (const group of groups) {
    for (const message of group) {
      byId.set(message.id, message);
    }
  }

  return [...byId.values()].sort((left, right) => {
    if (left.created_at !== right.created_at) {
      return left.created_at - right.created_at;
    }
    return left.id - right.id;
  });
}

export function upsertMessage(messages: ChatMessage[], incoming: ChatMessage) {
  return mergeMessages(messages, [incoming]);
}

export function applyReceiptStatusToMessages(
  messages: ChatMessage[],
  messageIds: number[],
  patch: Partial<ChatMessageReceipt> & { status?: ChatMessageReceipt["status"] },
) {
  if (!messageIds.length) {
    return messages;
  }

  const ids = new Set(messageIds);

  return messages.map((message) => {
    if (!ids.has(message.id)) {
      return message;
    }

    const receipt: ChatMessageReceipt = {
      user_id: patch.user_id ?? message.receipt?.user_id ?? 0,
      delivered_at:
        patch.delivered_at ?? message.receipt?.delivered_at ?? 0,
      read_at: patch.read_at ?? message.receipt?.read_at ?? 0,
      status:
        patch.status ??
        (patch.read_at && patch.read_at > 0
          ? "read"
          : patch.delivered_at && patch.delivered_at > 0
            ? "delivered"
            : message.receipt?.status ?? "sent"),
    };

    return {
      ...message,
      receipt,
    };
  });
}

export function applyPresenceToConversation(
  conversation: ChatConversationSummary,
  presence: ChatPresence,
) {
  if (conversation.counterpart?.id !== presence.user_id) {
    return conversation;
  }

  return {
    ...conversation,
    presence,
  };
}

export function isOwnMessage(message: ChatMessage, currentUserId: number) {
  return Number(message.sender_id) === Number(currentUserId);
}
