"use client";

import { useDeferredValue, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import type { ChatConversationSummary, ChatMessage } from "@/types/chat";
import { type ConnectionState } from "./chat/constants";
import { useChatConversations } from "./chat/useChatConversations";
import { useChatMessaging } from "./chat/useChatMessaging";
import { useChatRealtime } from "./chat/useChatRealtime";
import { parsePositiveInt } from "./chat/utils";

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
  const [activeConversationId, setActiveConversationId] = useState<
    number | null
  >(() => parsePositiveInt(searchParams.get("conversationId")));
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

  const {
    applyConversationSnapshot,
    refreshConversations,
    selectConversation,
  } = useChatConversations({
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
  });

  const {
    applyDeliveredEvent,
    applyReadEvent,
    markConversationAsRead,
    loadOlderMessages,
    uploadImage,
    sendMessage,
  } = useChatMessaging({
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
  });

  useChatRealtime({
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
  });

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
