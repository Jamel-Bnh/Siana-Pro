"use client";

import {
  useCallback,
  useDeferredValue,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { useSearchParams } from "next/navigation";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import { apiClient } from "@/lib/api-client";
import {
  applyPresenceToConversation,
  applyReceiptStatusToMessages,
  buildChatWebSocketUrl,
  getBrowserAccessToken,
  getMessagePreview,
  mergeMessages,
  sortConversations,
  upsertConversation,
  upsertMessage,
} from "@/lib/chat/helpers";
import type {
  ChatConversationSummary,
  ChatCreateConversationResponse,
  ChatErrorEvent,
  ChatGetConversationMessagesResponse,
  ChatListConversationsResponse,
  ChatMarkConversationReadResponse,
  ChatMessage,
  ChatMessageCreatedEvent,
  ChatMessagesDeliveredEvent,
  ChatMessagesReadEvent,
  ChatSendMessageResponse,
  ChatSocketEnvelope,
  ChatUploadImagesResponse,
} from "@/types/chat";

const MESSAGE_PAGE_SIZE = 50;
const HEARTBEAT_INTERVAL_MS = 25_000;
const RECONNECT_DELAY_MS = 3_000;
const READ_THROTTLE_MS = 1_500;

type ConnectionState = "connecting" | "connected" | "disconnected";

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

function parsePositiveInt(value: string | null) {
  if (!value) {
    return null;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function useChat() {
  const searchParams = useSearchParams();
  const sessionUser = useSessionUser();
  const currentUserId = Number(sessionUser?.id ?? 0);

  const [searchValue, setSearchValue] = useState(
    () => searchParams.get("search") ?? "",
  );
  const deferredSearch = useDeferredValue(searchValue.trim());

  const [conversations, setConversations] = useState<ChatConversationSummary[]>(
    [],
  );
  const [activeConversationId, setActiveConversationId] = useState<number | null>(
    () => parsePositiveInt(searchParams.get("conversationId")),
  );
  const [activeConversation, setActiveConversation] =
    useState<ChatConversationSummary | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationsLoading, setConversationsLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [messagesTotal, setMessagesTotal] = useState(0);
  const [messagesPage, setMessagesPage] = useState(1);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [creatingConversation, setCreatingConversation] = useState(false);
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("disconnected");
  const [pageError, setPageError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);

  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);
  const heartbeatTimerRef = useRef<number | null>(null);
  const shouldReconnectRef = useRef(true);
  const activeConversationIdRef = useRef<number | null>(activeConversationId);
  const activeConversationRef = useRef<ChatConversationSummary | null>(
    activeConversation,
  );
  const conversationsRef = useRef<ChatConversationSummary[]>(conversations);
  const conversationsRequestRef = useRef(0);
  const messagesRequestRef = useRef(0);
  const queryConversationKeyRef = useRef<string | null>(null);
  const lastReadAtRef = useRef<Record<number, number>>({});

  useEffect(() => {
    activeConversationIdRef.current = activeConversationId;
  }, [activeConversationId]);

  useEffect(() => {
    activeConversationRef.current = activeConversation;
  }, [activeConversation]);

  useEffect(() => {
    conversationsRef.current = conversations;
  }, [conversations]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsDocumentVisible(document.visibilityState === "visible");
    };

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const applyConversationSnapshot = useCallback(
    (conversation: ChatConversationSummary) => {
      setConversations((previous) =>
        sortConversations(upsertConversation(previous, conversation)),
      );

      if (activeConversationIdRef.current === conversation.id) {
        setActiveConversation((previous) =>
          previous ? { ...previous, ...conversation } : conversation,
        );
      }
    },
    [],
  );

  const refreshConversations = useCallback(
    async ({ silent = false }: { silent?: boolean } = {}) => {
      const requestId = conversationsRequestRef.current + 1;
      conversationsRequestRef.current = requestId;

      if (!silent) {
        setConversationsLoading(true);
      }

      try {
        const params: Record<string, string> = {};
        if (deferredSearch) {
          params.search = deferredSearch;
        }

        const response =
          await apiClient.get<ChatListConversationsResponse>(
            "/api/chat/conversations",
            {
              params,
            },
          );

        if (conversationsRequestRef.current !== requestId) {
          return;
        }

        const nextConversations = sortConversations(response.data.data ?? []);
        setConversations(nextConversations);
        setPageError(null);

        const requestedConversationId = parsePositiveInt(
          searchParams.get("conversationId"),
        );

        if (
          requestedConversationId &&
          nextConversations.some(
            (conversation) => conversation.id === requestedConversationId,
          )
        ) {
          setActiveConversationId(requestedConversationId);
          setActiveConversation(
            nextConversations.find(
              (conversation) => conversation.id === requestedConversationId,
            ) ?? null,
          );
        } else if (
          activeConversationIdRef.current == null &&
          nextConversations.length > 0
        ) {
          setActiveConversationId(nextConversations[0].id);
          setActiveConversation(nextConversations[0]);
        } else if (activeConversationIdRef.current != null) {
          const matchingConversation = nextConversations.find(
            (conversation) => conversation.id === activeConversationIdRef.current,
          );
          if (matchingConversation) {
            setActiveConversation((previous) =>
              previous
                ? { ...previous, ...matchingConversation }
                : matchingConversation,
            );
          }
        }
      } catch (error) {
        if (conversationsRequestRef.current !== requestId) {
          return;
        }

        setPageError(
          getErrorMessage(
            error,
            "Impossible de charger les conversations pour le moment.",
          ),
        );
        setConversations([]);
      } finally {
        if (conversationsRequestRef.current === requestId && !silent) {
          setConversationsLoading(false);
        }
      }
    },
    [deferredSearch, searchParams],
  );

  useEffect(() => {
    void refreshConversations();
  }, [refreshConversations]);

  const selectConversation = useCallback(
    (conversationId: number, conversation?: ChatConversationSummary | null) => {
      setActionError(null);
      setActiveConversationId(conversationId);
      if (conversation) {
        setActiveConversation(conversation);
      }
    },
    [],
  );

  useEffect(() => {
    if (activeConversationId == null) {
      setActiveConversation(null);
      setMessages([]);
      setMessagesTotal(0);
      setMessagesPage(1);
      return;
    }

    const matchingConversation = conversations.find(
      (conversation) => conversation.id === activeConversationId,
    );

    if (matchingConversation) {
      setActiveConversation((previous) =>
        previous ? { ...previous, ...matchingConversation } : matchingConversation,
      );
    }
  }, [activeConversationId, conversations]);

  useEffect(() => {
    const requestedConversationId = parsePositiveInt(
      searchParams.get("conversationId"),
    );

    if (
      requestedConversationId &&
      requestedConversationId !== activeConversationId &&
      conversations.some((conversation) => conversation.id === requestedConversationId)
    ) {
      const conversation =
        conversations.find((item) => item.id === requestedConversationId) ?? null;
      setActiveConversationId(requestedConversationId);
      setActiveConversation(conversation);
      return;
    }

    if (activeConversationId == null && conversations.length > 0) {
      setActiveConversationId(conversations[0].id);
      setActiveConversation(conversations[0]);
    }
  }, [activeConversationId, conversations, searchParams]);

  useEffect(() => {
    const partnerId = parsePositiveInt(searchParams.get("partnerId"));
    const customerId = parsePositiveInt(searchParams.get("customerId"));
    const orderId = parsePositiveInt(searchParams.get("orderId"));
    const categoryId = parsePositiveInt(searchParams.get("categoryId"));
    const contextLabel = searchParams.get("contextLabel")?.trim() ?? "";
    const initialMessage = searchParams.get("message")?.trim() ?? "";
    const mediaUrl = searchParams.get("mediaUrl")?.trim() ?? "";
    const requestedConversationId = parsePositiveInt(
      searchParams.get("conversationId"),
    );

    if (requestedConversationId || (!partnerId && !customerId)) {
      return;
    }

    const queryKey = JSON.stringify({
      partnerId,
      customerId,
      orderId,
      categoryId,
      contextLabel,
      initialMessage,
      mediaUrl,
    });

    if (queryConversationKeyRef.current === queryKey) {
      return;
    }

    queryConversationKeyRef.current = queryKey;
    setCreatingConversation(true);
    setActionError(null);

    const body: Record<string, unknown> = {};
    if (partnerId) {
      body.partner_id = partnerId;
    }
    if (customerId) {
      body.customer_id = customerId;
    }
    if (orderId) {
      body.order_id = orderId;
    }
    if (categoryId) {
      body.category_id = categoryId;
    }
    if (contextLabel) {
      body.context_label = contextLabel;
    }
    if (initialMessage) {
      body.initial_message = initialMessage;
    }
    if (mediaUrl) {
      body.media_url = mediaUrl;
      body.message_type = "image";
    }

    void apiClient
      .post<ChatCreateConversationResponse>("/api/chat/conversations", {
        body,
      })
      .then((response) => {
        const conversation = response.data.data.conversation;
        applyConversationSnapshot(conversation);
        setActiveConversationId(conversation.id);
        setActiveConversation(conversation);
        setPageError(null);
      })
      .catch((error) => {
        setActionError(
          getErrorMessage(
            error,
            "Impossible d'ouvrir cette conversation pour le moment.",
          ),
        );
      })
      .finally(() => {
        setCreatingConversation(false);
      });
  }, [applyConversationSnapshot, searchParams]);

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
                    conversation.last_message.receipt?.user_id ?? payload.user_id,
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
        payload.message_ids.includes(activeConversationRef.current.last_message.id)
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
    [],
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
    [currentUserId],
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
        const response =
          await apiClient.post<ChatMarkConversationReadResponse>(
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
    [applyReadEvent],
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
  }, [activeConversationId, applyConversationSnapshot, markConversationAsRead]);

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
    if (!activeConversationId || loadingOlder || messages.length >= messagesTotal) {
      return;
    }

    const nextPage = messagesPage + 1;
    setLoadingOlder(true);

    try {
      const response =
        await apiClient.get<ChatGetConversationMessagesResponse>(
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
  ]);

  const uploadImage = useCallback(async (file: File) => {
    setUploadingImage(true);
    setActionError(null);

    const formData = new FormData();
    formData.append("images", file);

    try {
      const response =
        await apiClient.post<ChatUploadImagesResponse>(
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
  }, []);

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

      try {
        const response =
          await apiClient.post<ChatSendMessageResponse>(
            `/api/chat/conversations/${activeConversationId}/messages`,
            {
              body,
            },
          );

        const message = response.data.data;
        setMessages((previous) => upsertMessage(previous, message));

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
    [activeConversationId, applyConversationSnapshot, refreshConversations],
  );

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

        if (activeConversationRef.current?.counterpart?.id === presence.user_id) {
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
        const isActive = activeConversationIdRef.current === data.conversation_id;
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

          socket.send(JSON.stringify({ event: "presence.heartbeat", data: {} }));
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

        reconnectTimerRef.current = window.setTimeout(connect, RECONNECT_DELAY_MS);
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
  }, []);

  return {
    sessionUser,
    currentUserId,
    searchValue,
    setSearchValue,
    conversations,
    conversationsLoading,
    activeConversationId,
    activeConversation,
    selectConversation,
    clearActiveConversation: () => {
      setActiveConversationId(null);
      setActiveConversation(null);
    },
    creatingConversation,
    messages,
    messagesLoading,
    loadingOlder,
    hasOlderMessages: messages.length < messagesTotal,
    sendMessage,
    sendingMessage,
    uploadImage,
    uploadingImage,
    loadOlderMessages,
    connectionState,
    pageError,
    actionError,
    clearActionError: () => setActionError(null),
    clearPageError: () => setPageError(null),
  };
}
