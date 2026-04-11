"use client";

import { useCallback, useEffect } from "react";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

import { apiClient } from "@/lib/api-client";
import {
  applyReceiptStatusToMessages,
  getMessagePreview,
  mergeMessages,
  sortConversations,
  upsertMessage,
} from "@/lib/chat/helpers";
import type {
  ChatConversationSummary,
  ChatGetConversationMessagesResponse,
  ChatMarkConversationReadResponse,
  ChatMessage,
  ChatMessagesDeliveredEvent,
  ChatMessagesReadEvent,
  ChatSendMessageResponse,
  ChatUploadImagesResponse,
} from "@/types/chat";
import { MESSAGE_PAGE_SIZE, READ_THROTTLE_MS } from "./constants";
import { getErrorMessage } from "./utils";

type SetState<T> = Dispatch<SetStateAction<T>>;

type UseChatMessagingParams = {
  currentUserId: number;
  activeConversationId: number | null;
  activeConversation: ChatConversationSummary | null;
  activeConversationRef: MutableRefObject<ChatConversationSummary | null>;
  messages: ChatMessage[];
  messagesTotal: number;
  messagesPage: number;
  loadingOlder: boolean;
  isDocumentVisible: boolean;
  messagesRequestRef: MutableRefObject<number>;
  lastReadAtRef: MutableRefObject<Record<number, number>>;
  setConversations: SetState<ChatConversationSummary[]>;
  setActiveConversation: SetState<ChatConversationSummary | null>;
  setMessages: SetState<ChatMessage[]>;
  setMessagesLoading: SetState<boolean>;
  setLoadingOlder: SetState<boolean>;
  setMessagesTotal: SetState<number>;
  setMessagesPage: SetState<number>;
  setSendingMessage: SetState<boolean>;
  setUploadingImage: SetState<boolean>;
  setPageError: SetState<string | null>;
  setActionError: SetState<string | null>;
  applyConversationSnapshot: (conversation: ChatConversationSummary) => void;
  refreshConversations: (options?: { silent?: boolean }) => Promise<void>;
};

export function useChatMessaging({
  currentUserId,
  activeConversationId,
  activeConversation,
  activeConversationRef,
  messages,
  messagesTotal,
  messagesPage,
  loadingOlder,
  isDocumentVisible,
  messagesRequestRef,
  lastReadAtRef,
  setConversations,
  setActiveConversation,
  setMessages,
  setMessagesLoading,
  setLoadingOlder,
  setMessagesTotal,
  setMessagesPage,
  setSendingMessage,
  setUploadingImage,
  setPageError,
  setActionError,
  applyConversationSnapshot,
  refreshConversations,
}: UseChatMessagingParams) {
  const applyDeliveredEvent = useCallback(
    (payload: ChatMessagesDeliveredEvent) => {
      setMessages((previous) =>
        applyReceiptStatusToMessages(previous, payload.message_ids, {
          user_id: payload.user_id,
          delivered_at: payload.delivered_at,
          status: "delivered",
        }),
      );

      setConversations((previous) =>
        sortConversations(
          previous.map((conversation) => {
            if (
              conversation.id !== payload.conversation_id ||
              !conversation.last_message ||
              !payload.message_ids.includes(conversation.last_message.id)
            ) {
              return conversation;
            }

            return {
              ...conversation,
              last_message: {
                ...conversation.last_message,
                receipt: {
                  user_id:
                    conversation.last_message.receipt?.user_id ??
                    payload.user_id,
                  delivered_at: payload.delivered_at,
                  read_at: conversation.last_message.receipt?.read_at ?? 0,
                  status:
                    conversation.last_message.receipt?.read_at &&
                    conversation.last_message.receipt.read_at > 0
                      ? "read"
                      : "delivered",
                },
              },
            };
          }),
        ),
      );

      if (
        activeConversationRef.current?.id === payload.conversation_id &&
        activeConversationRef.current.last_message &&
        payload.message_ids.includes(
          activeConversationRef.current.last_message.id,
        )
      ) {
        setActiveConversation((previous) => {
          if (!previous?.last_message) {
            return previous;
          }

          return {
            ...previous,
            last_message: {
              ...previous.last_message,
              receipt: {
                user_id:
                  previous.last_message.receipt?.user_id ?? payload.user_id,
                delivered_at: payload.delivered_at,
                read_at: previous.last_message.receipt?.read_at ?? 0,
                status:
                  previous.last_message.receipt?.read_at &&
                  previous.last_message.receipt.read_at > 0
                    ? "read"
                    : "delivered",
              },
            },
          };
        });
      }
    },
    [
      activeConversationRef,
      setActiveConversation,
      setConversations,
      setMessages,
    ],
  );

  const applyReadEvent = useCallback(
    (payload: ChatMessagesReadEvent) => {
      setMessages((previous) =>
        applyReceiptStatusToMessages(previous, payload.message_ids, {
          user_id: payload.user_id,
          delivered_at: payload.read_at,
          read_at: payload.read_at,
          status: "read",
        }),
      );

      setConversations((previous) =>
        sortConversations(
          previous.map((conversation) => {
            if (conversation.id !== payload.conversation_id) {
              return conversation;
            }

            const nextConversation = { ...conversation };
            if (payload.user_id === currentUserId) {
              nextConversation.unread_count = 0;
            }

            if (
              nextConversation.last_message &&
              payload.message_ids.includes(nextConversation.last_message.id)
            ) {
              nextConversation.last_message = {
                ...nextConversation.last_message,
                receipt: {
                  user_id:
                    nextConversation.last_message.receipt?.user_id ??
                    payload.user_id,
                  delivered_at: payload.read_at,
                  read_at: payload.read_at,
                  status: "read",
                },
              };
            }

            return nextConversation;
          }),
        ),
      );

      if (activeConversationRef.current?.id === payload.conversation_id) {
        setActiveConversation((previous) => {
          if (!previous) {
            return previous;
          }

          const nextConversation = { ...previous };
          if (payload.user_id === currentUserId) {
            nextConversation.unread_count = 0;
          }

          if (
            nextConversation.last_message &&
            payload.message_ids.includes(nextConversation.last_message.id)
          ) {
            nextConversation.last_message = {
              ...nextConversation.last_message,
              receipt: {
                user_id:
                  nextConversation.last_message.receipt?.user_id ??
                  payload.user_id,
                delivered_at: payload.read_at,
                read_at: payload.read_at,
                status: "read",
              },
            };
          }

          return nextConversation;
        });
      }
    },
    [
      activeConversationRef,
      currentUserId,
      setActiveConversation,
      setConversations,
      setMessages,
    ],
  );

  const markConversationAsRead = useCallback(
    async (conversationId: number) => {
      const now = Date.now();
      const lastReadAt = lastReadAtRef.current[conversationId] ?? 0;
      if (now - lastReadAt < READ_THROTTLE_MS) {
        return;
      }

      lastReadAtRef.current[conversationId] = now;

      setConversations((previous) =>
        previous.map((conversation) =>
          conversation.id === conversationId
            ? { ...conversation, unread_count: 0 }
            : conversation,
        ),
      );
      setActiveConversation((previous) =>
        previous?.id === conversationId
          ? { ...previous, unread_count: 0 }
          : previous,
      );

      try {
        const response = await apiClient.post<ChatMarkConversationReadResponse>(
          `/api/chat/conversations/${conversationId}/read`,
          {
            body: {},
          },
        );

        applyReadEvent(response.data.data);
      } catch (error) {
        setActionError(
          getErrorMessage(
            error,
            "Impossible de marquer cette conversation comme lue.",
          ),
        );
      }
    },
    [
      applyReadEvent,
      lastReadAtRef,
      setActionError,
      setActiveConversation,
      setConversations,
    ],
  );

  useEffect(() => {
    if (!activeConversationId) {
      return;
    }

    const requestId = messagesRequestRef.current + 1;
    messagesRequestRef.current = requestId;
    setMessagesLoading(true);
    setActionError(null);

    void apiClient
      .get<ChatGetConversationMessagesResponse>(
        `/api/chat/conversations/${activeConversationId}/messages`,
        {
          params: {
            page: 1,
            limit: MESSAGE_PAGE_SIZE,
          },
        },
      )
      .then((response) => {
        if (messagesRequestRef.current !== requestId) {
          return;
        }

        const conversation = response.data.data.conversation;
        const nextMessages = response.data.data.messages ?? [];

        setMessages(mergeMessages(nextMessages));
        setMessagesPage(1);
        setMessagesTotal(response.data.meta.total ?? nextMessages.length);
        setPageError(null);
        setActiveConversation(conversation);
        applyConversationSnapshot(conversation);

        if (conversation.unread_count > 0) {
          void markConversationAsRead(conversation.id);
        }
      })
      .catch((error) => {
        if (messagesRequestRef.current !== requestId) {
          return;
        }

        setMessages([]);
        setMessagesTotal(0);
        setMessagesPage(1);
        setPageError(
          getErrorMessage(
            error,
            "Impossible de charger les messages de cette conversation.",
          ),
        );
      })
      .finally(() => {
        if (messagesRequestRef.current === requestId) {
          setMessagesLoading(false);
        }
      });
  }, [
    activeConversationId,
    applyConversationSnapshot,
    markConversationAsRead,
    messagesRequestRef,
    setActionError,
    setActiveConversation,
    setMessages,
    setMessagesLoading,
    setMessagesPage,
    setMessagesTotal,
    setPageError,
  ]);

  useEffect(() => {
    if (
      activeConversation &&
      activeConversation.unread_count > 0 &&
      isDocumentVisible
    ) {
      void markConversationAsRead(activeConversation.id);
    }
  }, [activeConversation, isDocumentVisible, markConversationAsRead]);

  const loadOlderMessages = useCallback(async () => {
    if (
      !activeConversationId ||
      loadingOlder ||
      messages.length >= messagesTotal
    ) {
      return;
    }

    const nextPage = messagesPage + 1;
    setLoadingOlder(true);

    try {
      const response = await apiClient.get<ChatGetConversationMessagesResponse>(
        `/api/chat/conversations/${activeConversationId}/messages`,
        {
          params: {
            page: nextPage,
            limit: MESSAGE_PAGE_SIZE,
          },
        },
      );

      setMessages((previous) =>
        mergeMessages(response.data.data.messages ?? [], previous),
      );
      setMessagesPage(nextPage);
      setMessagesTotal(response.data.meta.total ?? messagesTotal);
      applyConversationSnapshot(response.data.data.conversation);
    } catch (error) {
      setActionError(
        getErrorMessage(
          error,
          "Impossible de charger les anciens messages pour le moment.",
        ),
      );
    } finally {
      setLoadingOlder(false);
    }
  }, [
    activeConversationId,
    applyConversationSnapshot,
    loadingOlder,
    messages.length,
    messagesPage,
    messagesTotal,
    setActionError,
    setLoadingOlder,
    setMessages,
    setMessagesPage,
    setMessagesTotal,
  ]);

  const uploadImage = useCallback(
    async (file: File) => {
      setUploadingImage(true);
      setActionError(null);

      const formData = new FormData();
      formData.append("images", file);

      try {
        const response = await apiClient.post<ChatUploadImagesResponse>(
          "/api/chat/uploads/images",
          {
            body: formData,
          },
        );

        const uploadedUrl = response.data.data?.urls?.[0];
        if (!uploadedUrl) {
          throw new Error("Le serveur n'a renvoyé aucune image.");
        }

        return uploadedUrl;
      } finally {
        setUploadingImage(false);
      }
    },
    [setActionError, setUploadingImage],
  );

  const sendMessage = useCallback(
    async ({
      content,
      mediaUrl,
      messageType,
    }: {
      content: string;
      mediaUrl?: string;
      messageType?: "text" | "image";
    }) => {
      if (!activeConversationId) {
        throw new Error("Aucune conversation sélectionnée.");
      }

      setSendingMessage(true);
      setActionError(null);

      const body: Record<string, unknown> = {
        content: content.trim(),
      };

      if (mediaUrl?.trim()) {
        body.media_url = mediaUrl.trim();
      }
      if (messageType) {
        body.message_type = messageType;
      }

      const now = Math.floor(Date.now() / 1000);
      const optimisticClientId = `local-${activeConversationId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const optimisticMessage: ChatMessage = {
        id: -Date.now(),
        client_id: optimisticClientId,
        local_status: "sending",
        conversation_id: activeConversationId,
        sender_id: currentUserId,
        type: messageType ?? (mediaUrl?.trim() ? "image" : "text"),
        content: content.trim(),
        media_url: mediaUrl?.trim() ?? "",
        created_at: now,
        updated_at: now,
      };

      setMessages((previous) => upsertMessage(previous, optimisticMessage));

      const optimisticConversationUpdate =
        activeConversationRef.current &&
        activeConversationRef.current.id === activeConversationId
          ? {
              ...activeConversationRef.current,
              last_message: optimisticMessage,
              last_message_preview: getMessagePreview(optimisticMessage),
              last_message_at: optimisticMessage.created_at,
              updated_at: optimisticMessage.updated_at,
            }
          : null;

      if (optimisticConversationUpdate) {
        applyConversationSnapshot(optimisticConversationUpdate);
        setActiveConversation(optimisticConversationUpdate);
      }

      try {
        const response = await apiClient.post<ChatSendMessageResponse>(
          `/api/chat/conversations/${activeConversationId}/messages`,
          {
            body,
          },
        );

        const message = response.data.data;
        setMessages((previous) => {
          const withoutOptimistic = previous.filter(
            (item) => item.client_id !== optimisticClientId,
          );
          return upsertMessage(withoutOptimistic, message);
        });

        const conversationUpdate =
          activeConversationRef.current &&
          activeConversationRef.current.id === activeConversationId
            ? {
                ...activeConversationRef.current,
                last_message: message,
                last_message_preview: getMessagePreview(message),
                last_message_at: message.created_at,
                updated_at: message.updated_at,
              }
            : null;

        if (conversationUpdate) {
          applyConversationSnapshot(conversationUpdate);
          setActiveConversation(conversationUpdate);
        } else {
          void refreshConversations({ silent: true });
        }

        return message;
      } catch (error) {
        setMessages((previous) =>
          previous.filter((item) => item.client_id !== optimisticClientId),
        );

        void refreshConversations({ silent: true });

        const message = getErrorMessage(
          error,
          "Impossible d'envoyer ce message.",
        );
        setActionError(message);
        throw new Error(message);
      } finally {
        setSendingMessage(false);
      }
    },
    [
      activeConversationId,
      activeConversationRef,
      applyConversationSnapshot,
      refreshConversations,
      setActionError,
      setActiveConversation,
      setMessages,
      setSendingMessage,
    ],
  );

  return {
    applyDeliveredEvent,
    applyReadEvent,
    markConversationAsRead,
    loadOlderMessages,
    uploadImage,
    sendMessage,
  };
}
