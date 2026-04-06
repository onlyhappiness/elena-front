export type Emotion =
  | "happy"
  | "calm"
  | "anxious"
  | "nostalgic"
  | "excited"
  | "sad";

export interface Message {
  role: "user" | "assistant";
  content: string;
  emotion: Emotion | null;
  image_url: string | null;
  created_at?: string;
}

export interface ChatRequest {
  user_id: string;
  message: string;
  session_id: string | null;
}

export interface ChatResponse {
  message: string;
  session_id: string;
  image_url: string | null;
  emotion: Emotion | null;
}

export interface HistoryResponse {
  session_id: string;
  messages: Message[];
}
