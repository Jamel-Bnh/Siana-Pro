"use client";

import { useEffect, useEffectEvent } from "react";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

import {
  applyPresenceToConversation,
  buildChatWebSocketUrl,
  getBrowserAccessToken,
  getMessagePreview,
  sortConversations,
  upsertMessage,
} from "@/lib/chat/helpers";
import type {
  ChatConversationSummary,
  ChatErrorEvent,
  ChatMessage,
  ChatMessageCreatedEvent,
  ChatMessagesDeliveredEvent,
  ChatMessagesReadEvent,
  ChatSocketEnvelope,
} from "@/types/chat";
import {
  HEARTBEAT_INTERVAL_MS,
  RECONNECT_DELAY_MS,
  type ConnectionState,
} from "./constants";

type SetState<T> = Dispatch<SetStateAction<T>>;

type UseChatRealtimeParams = {
  currentUserId: number;
  activeConversationIdRef: MutableRefObject<number | null>;
  activeConversationRef: MutableRefObject<ChatConversationSummary | null>;
  conversationsRef: MutableRefObject<ChatConversationSummary[]>;
  socketRef: MutableRefObject<WebSocket | null>;
  reconnectTimerRef: MutableRefObject<number | null>;
  heartbeatTimerRef: MutableRefObject<number | null>;
  shouldReconnectRef: MutableRefObject<boolean>;
  setMessages: SetState<ChatMessage[]>;
  setConversations: SetState<ChatConversationSummary[]>;
  setActiveConversation: SetState<ChatConversationSummary | null>;
  setActionError: SetState<string | null>;
  setConnectionState: SetState<ConnectionState>;
  refreshConversations: (options?: { silent?: boolean }) => Promise<void>;
  markConversationAsRead: (conversationId: number) => Promise<void>;
  applyDeliveredEvent: (payload: ChatMessagesDeliveredEvent) => void;
  applyReadEvent: (payload: ChatMessagesReadEvent) => void;
};

export function useChatRealtime({
  currentUserId,
  activeConversationIdRef,
  activeConversationRef,
  conversationsRef,
  socketRef,
  reconnectTimerRef,
  heartbeatTimerRef,
  shouldReconnectRef,
  setMessages,
  setConversations,
  setActiveConversation,
  setActionError,
  setConnectionState,
  refreshConversations,
  markConversationAsRead,
  applyDeliveredEvent,
  applyReadEvent,
}: UseChatRealtimeParams) {
  const handleSocketEvent = useEffectEvent((payload: unknown) => {
    const envelope = payload as ChatSocketEnvelope<unknown>;
    if (!envelope || typeof envelope.event !== "string") {
      return;
    }

    switch (envelope.event) {
      case "pong":
        return;
      case "presence.updated": {
        const presence = envelope.data as ChatConversationSummary["presence"];
        if (!presence) {
          return;
        }

        setConversations((previous) =>
          previous.map((conversation) =>
            applyPresenceToConversation(conversation, presence),
          ),
        );

        if (
          activeConversationRef.current?.counterpart?.id === presence.user_id
        ) {
          setActiveConversation((previous) =>
            previous ? { ...previous, presence } : previous,
          );
        }
        return;
      }
      case "chat.message.created": {
        const data = envelope.data as ChatMessageCreatedEvent;
        if (!data?.message) {
          return;
        }

        const message = data.message;
        const isIncoming = Number(message.sender_id) !== currentUserId;
        const isActive =
          activeConversationIdRef.current === data.conversation_id;
        const isVisible =
          typeof document === "undefined" ||
          document.visibilityState === "visible";

        if (isActive) {
          setMessages((previous) => upsertMessage(previous, message));
        }

        const knownConversation =
          conversationsRef.current.some(
            (conversation) => conversation.id === data.conversation_id,
          ) || activeConversationRef.current?.id === data.conversation_id;

        if (knownConversation) {
          setConversations((previous) =>
            sortConversations(
              previous.map((conversation) => {
                if (conversation.id !== data.conversation_id) {
                  return conversation;
                }

                return {
                  ...conversation,
                  last_message: message,
                  last_message_preview: getMessagePreview(message),
                  last_message_at: message.created_at,
                  updated_at: message.updated_at,
                  unread_count:
                    isIncoming && (!isActive || !isVisible)
                      ? conversation.unread_count + 1
                      : 0,
                };
              }),
            ),
          );

          if (activeConversationRef.current?.id === data.conversation_id) {
            setActiveConversation((previous) =>
              previous
                ? {
                    ...previous,
                    last_message: message,
                    last_message_preview: getMessagePreview(message),
                    last_message_at: message.created_at,
                    updated_at: message.updated_at,
                    unread_count:
                      isIncoming && !isVisible ? previous.unread_count + 1 : 0,
                  }
                : previous,
            );
          }
        } else {
          void refreshConversations({ silent: true });
        }

        if (isIncoming && isActive && isVisible) {
          void markConversationAsRead(data.conversation_id);
        }
        return;
      }
      case "chat.messages.delivered":
        applyDeliveredEvent(envelope.data as ChatMessagesDeliveredEvent);
        return;
      case "chat.messages.read":
        applyReadEvent(envelope.data as ChatMessagesReadEvent);
        return;
      case "chat.error": {
        const error = envelope.data as ChatErrorEvent;
        setActionError(error?.message || "Une erreur de chat est survenue.");
        return;
      }
      default:
        return;
    }
  });

  useEffect(() => {
    shouldReconnectRef.current = true;

    const connect = () => {
      const token = getBrowserAccessToken();
      if (!token) {
        setConnectionState("disconnected");
        return;
      }

      if (socketRef.current?.readyState === WebSocket.OPEN) {
        return;
      }

      setConnectionState("connecting");

      const socket = new WebSocket(buildChatWebSocketUrl(token));
      socketRef.current = socket;

      socket.addEventListener("open", () => {
        setConnectionState("connected");

        const sendHeartbeat = () => {
          if (socket.readyState !== WebSocket.OPEN) {
            return;
          }

          socket.send(
            JSON.stringify({ event: "presence.heartbeat", data: {} }),
          );
        };

        sendHeartbeat();

        if (heartbeatTimerRef.current) {
          window.clearInterval(heartbeatTimerRef.current);
        }
        heartbeatTimerRef.current = window.setInterval(
          sendHeartbeat,
          HEARTBEAT_INTERVAL_MS,
        );
      });

      socket.addEventListener("message", (event) => {
        try {
          handleSocketEvent(JSON.parse(event.data));
        } catch {
          setActionError("Réception d'un message temps réel invalide.");
        }
      });

      socket.addEventListener("error", () => {
        setConnectionState("disconnected");
      });

      socket.addEventListener("close", () => {
        if (socketRef.current === socket) {
          socketRef.current = null;
        }

        if (heartbeatTimerRef.current) {
          window.clearInterval(heartbeatTimerRef.current);
          heartbeatTimerRef.current = null;
        }

        setConnectionState("disconnected");

        if (!shouldReconnectRef.current) {
          return;
        }

        reconnectTimerRef.current = window.setTimeout(
          connect,
          RECONNECT_DELAY_MS,
        );
      });
    };

    connect();

    return () => {
      shouldReconnectRef.current = false;

      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }

      if (heartbeatTimerRef.current) {
        window.clearInterval(heartbeatTimerRef.current);
        heartbeatTimerRef.current = null;
      }

      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, [
    activeConversationIdRef,
    activeConversationRef,
    applyDeliveredEvent,
    applyReadEvent,
    conversationsRef,
    heartbeatTimerRef,
    markConversationAsRead,
    reconnectTimerRef,
    refreshConversations,
    setActionError,
    setActiveConversation,
    setConnectionState,
    setConversations,
    setMessages,
    shouldReconnectRef,
    socketRef,
  ]);
}
