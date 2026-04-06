"use client";

import { useChat } from "@/hooks/useChat";
import MessageList from "./message-list";
import InputBar from "./input-bar";

export default function ChatWindow() {
  const { messages, isLoading, error, send, clearError } = useChat();

  return (
    <div className="flex flex-col h-full">
      <MessageList messages={messages} isLoading={isLoading} />
      {error && (
        <div className="px-4 py-2 mx-4 mb-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-500 flex items-center justify-between gap-2">
          <span>{error}</span>
          <button
            onClick={clearError}
            className="text-zinc-400 hover:text-zinc-600 text-xs shrink-0"
          >
            닫기
          </button>
        </div>
      )}
      <InputBar onSend={send} disabled={isLoading} />
    </div>
  );
}
