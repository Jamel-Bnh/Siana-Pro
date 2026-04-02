"use client";

import { useCallback, useEffect } from "react";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { ReadonlyURLSearchParams } from "next/navigation";

import { apiClient } from "@/lib/api-client";
import { sortConversations, upsertConversation } from "@/lib/chat/helpers";
import type {
  ChatConversationSummary,
  ChatCreateConversationResponse,
  ChatListConversationsResponse,
  ChatMessage,
} from "@/types/chat";
import { getErrorMessage, parsePositiveInt } from "./utils";

type SetState<T> = Dispatch<SetStateAction<T>>;

type UseChatConversationsParams = {
  deferredSearch: string;
  searchParams: ReadonlyURLSearchParams;
  conversations: ChatConversationSummary[];
  activeConversationId: number | null;
  activeConversationIdRef: MutableRefObject<number | null>;
  conversationsRequestRef: MutableRefObject<number>;
  queryConversationKeyRef: MutableRefObject<string | null>;
  setConversations: SetState<ChatConversationSummary[]>;
  setConversationsLoading: SetState<boolean>;
  setActiveConversationId: SetState<number | null>;
  setActiveConversation: SetState<ChatConversationSummary | null>;
  setMessages: SetState<ChatMessage[]>;
  setMessagesTotal: SetState<number>;
  setMessagesPage: SetState<number>;
  setPageError: SetState<string | null>;
  setActionError: SetState<string | null>;
  setCreatingConversation: SetState<boolean>;
};

export function useChatConversations({
  deferredSearch,
  searchParams,
  conversations,
  activeConversationId,
  activeConversationIdRef,
  conversationsRequestRef,
  queryConversationKeyRef,
  setConversations,
  setConversationsLoading,
  setActiveConversationId,
  setActiveConversation,
  setMessages,
  setMessagesTotal,
  setMessagesPage,
  setPageError,
  setActionError,
  setCreatingConversation,
}: UseChatConversationsParams) {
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
    [activeConversationIdRef, setActiveConversation, setConversations],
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

        const response = await apiClient.get<ChatListConversationsResponse>(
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
            (conversation) =>
              conversation.id === activeConversationIdRef.current,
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
    [
      deferredSearch,
      searchParams,
      activeConversationIdRef,
      conversationsRequestRef,
      setConversationsLoading,
      setConversations,
      setPageError,
      setActiveConversationId,
      setActiveConversation,
    ],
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
    [setActionError, setActiveConversationId, setActiveConversation],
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
        previous
          ? { ...previous, ...matchingConversation }
          : matchingConversation,
      );
    }
  }, [
    activeConversationId,
    conversations,
    setActiveConversation,
    setMessages,
    setMessagesTotal,
    setMessagesPage,
  ]);

  useEffect(() => {
    const requestedConversationId = parsePositiveInt(
      searchParams.get("conversationId"),
    );

    if (
      requestedConversationId &&
      requestedConversationId !== activeConversationId &&
      conversations.some(
        (conversation) => conversation.id === requestedConversationId,
      )
    ) {
      const conversation =
        conversations.find((item) => item.id === requestedConversationId) ??
        null;
      setActiveConversationId(requestedConversationId);
      setActiveConversation(conversation);
      return;
    }

    if (activeConversationId == null && conversations.length > 0) {
      setActiveConversationId(conversations[0].id);
      setActiveConversation(conversations[0]);
    }
  }, [
    activeConversationId,
    conversations,
    searchParams,
    setActiveConversationId,
    setActiveConversation,
  ]);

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
  }, [
    applyConversationSnapshot,
    searchParams,
    queryConversationKeyRef,
    setCreatingConversation,
    setActionError,
    setActiveConversationId,
    setActiveConversation,
    setPageError,
  ]);

  return {
    applyConversationSnapshot,
    refreshConversations,
    selectConversation,
  };
}
