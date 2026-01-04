export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
  urls: string[];
};

export type ChatApiResponse = {
  sessionId: string;
  sessionTitle: string;
  message: string;
  senderType: "USER" | "AI";
  urls: string[];
};

export type ChatPayload = {
  sessionId: string | null;
  message: string;
};

export type ChatHistoryItem = {
  id: string;
  sessionId: string;
  message: string;
  senderType: "USER" | "AI";
  urls: string[];
};