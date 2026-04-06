import type { ChatRequest, ChatResponse, HistoryResponse } from "@/types/chat";
import { request } from "./client";

export function sendMessage(req: ChatRequest): Promise<ChatResponse> {
  return request<ChatResponse>("/chat", {
    method: "POST",
    body: JSON.stringify(req),
  });
}

export function fetchHistory(
  sessionId: string,
  userId: string
): Promise<HistoryResponse> {
  const params = new URLSearchParams({ user_id: userId });
  return request<HistoryResponse>(`/chat/${sessionId}/history?${params}`);
}

export async function deleteSession(
  sessionId: string,
  userId: string
): Promise<void> {
  const params = new URLSearchParams({ user_id: userId });
  await request<unknown>(`/chat/${sessionId}?${params}`, {
    method: "DELETE",
  });
}
