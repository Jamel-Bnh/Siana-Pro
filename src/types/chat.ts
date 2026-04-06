export type ChatMessageType = "text" | "image" | "file" | "system";
export type ChatReceiptStatus = "sent" | "delivered" | "read";

export interface ChatUserBrief {
  id: number;
  username: string;
  names: string;
  avatar: string;
}

export interface ChatPresence {
  user_id: number;
  is_online: boolean;
  active_connections: number;
  last_heartbeat_at: number;
  last_seen_at: number;
}

export interface ChatMessageReceipt {
  user_id: number;
  delivered_at: number;
  read_at: number;
  status: ChatReceiptStatus;
}

export interface ChatMessage {
  id: number;
  client_id?: string;
  local_status?: "sending" | "failed";
  conversation_id: number;
  sender_id: number;
  sender?: ChatUserBrief | null;
  type: ChatMessageType;
  content: string;
  media_url: string;
  receipt?: ChatMessageReceipt | null;
  created_at: number;
  updated_at: number;
}

export interface ChatCategoryBrief {
  id: number;
  name: string;
}

export interface ChatConversationServiceContext {
  order_id?: number | null;
  category?: ChatCategoryBrief | null;
  context_label: string;
}

export interface ChatConversationSummary {
  id: number;
  customer_id: number;
  partner_id: number;
  counterpart?: ChatUserBrief | null;
  presence?: ChatPresence | null;
  service_context: ChatConversationServiceContext;
  last_message?: ChatMessage | null;
  last_message_preview: string;
  last_message_at: number;
  unread_count: number;
  created_at: number;
  updated_at: number;
}

export interface ChatPaginationMeta {
  page: number;
  limit: number;
  total: number;
}

export interface ChatListConversationsResponse {
  status: string;
  data: ChatConversationSummary[];
  meta: ChatPaginationMeta;
}

export interface ChatGetConversationMessagesResponse {
  status: string;
  data: {
    conversation: ChatConversationSummary;
    messages: ChatMessage[];
  };
  meta: ChatPaginationMeta;
}

export interface ChatCreateConversationResponse {
  status: string;
  data: {
    conversation: ChatConversationSummary;
    message?: ChatMessage | null;
  };
}

export interface ChatSendMessageResponse {
  status: string;
  data: ChatMessage;
}

export interface ChatMessagesDeliveredEvent {
  conversation_id: number;
  user_id: number;
  message_ids: number[];
  delivered_at: number;
}

export interface ChatMessagesReadEvent {
  conversation_id: number;
  user_id: number;
  message_ids: number[];
  read_at: number;
}

export interface ChatMarkConversationReadResponse {
  status: string;
  data: ChatMessagesReadEvent;
}

export interface ChatPresenceResponse {
  status: string;
  data: ChatPresence;
}

export interface ChatUploadImagesResponse {
  status: string;
  message?: string;
  data?: {
    urls?: string[];
    count?: number;
  };
}

export interface ChatSocketEnvelope<T = unknown> {
  event: string;
  data: T;
}

export interface ChatMessageCreatedEvent {
  conversation_id: number;
  message: ChatMessage;
}

export interface ChatErrorEvent {
  message: string;
}
