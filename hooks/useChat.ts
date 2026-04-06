"use client";

import { useChatStore } from "@/store/chat-store";

export function useChat() {
  const messages = useChatStore((s) => s.messages);
  const isLoading = useChatStore((s) => s.isLoading);
  const currentSessionId = useChatStore((s) => s.currentSessionId);
  const error = useChatStore((s) => s.error);
  const send = useChatStore((s) => s.sendMessage);
  const loadHistory = useChatStore((s) => s.loadHistory);
  const startNewSession = useChatStore((s) => s.startNewSession);
  const clearError = useChatStore((s) => s.clearError);

  return {
    messages,
    isLoading,
    currentSessionId,
    error,
    send,
    loadHistory,
    startNewSession,
    clearError,
  };
}
