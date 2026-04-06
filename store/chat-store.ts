import { create } from "zustand";
import * as api from "@/api";
import { getUserId } from "@/lib/user";
import type { Message, ChatRequest } from "@/types/chat";

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  currentSessionId: string | null;
  error: string | null;
}

interface ChatActions {
  sendMessage: (content: string) => Promise<void>;
  loadHistory: (sessionId: string) => Promise<void>;
  startNewSession: () => void;
  clearError: () => void;
}

export const useChatStore = create<ChatState & ChatActions>((set, get) => ({
  messages: [],
  isLoading: false,
  currentSessionId: null,
  error: null,

  sendMessage: async (content: string) => {
    const userId = getUserId();
    const { currentSessionId } = get();

    const userMessage: Message = {
      role: "user",
      content,
      emotion: null,
      image_url: null,
    };

    set((state) => ({
      messages: [...state.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    try {
      const req: ChatRequest = {
        user_id: userId,
        message: content,
        session_id: currentSessionId,
      };

      const res = await api.sendMessage(req);

      const assistantMessage: Message = {
        role: "assistant",
        content: res.message,
        emotion: res.emotion,
        image_url: res.image_url,
      };

      set((state) => ({
        messages: [...state.messages, assistantMessage],
        currentSessionId: res.session_id,
        isLoading: false,
      }));
    } catch (err) {
      const message =
        err instanceof api.ApiError && err.status === 400
          ? "메시지를 다시 확인해줘"
          : err instanceof api.ApiError && err.status === 403
            ? "다시 시도해줄래?"
            : "잠깐 서버가 힘든가봐 😶 잠시 후 다시 시도해줘";

      set((state) => ({
        messages: state.messages.slice(0, -1),
        isLoading: false,
        error: message,
      }));
    }
  },

  loadHistory: async (sessionId: string) => {
    const userId = getUserId();
    set({ isLoading: true, error: null });

    try {
      const res = await api.fetchHistory(sessionId, userId);
      set({
        messages: res.messages,
        currentSessionId: res.session_id,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false, error: "대화를 찾을 수 없어" });
    }
  },

  startNewSession: () => {
    set({ messages: [], currentSessionId: null, error: null });
  },

  clearError: () => set({ error: null }),
}));
