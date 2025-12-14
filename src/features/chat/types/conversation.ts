export interface Conversation {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messageCount: number;
}

export interface ConversationListResponse {
  conversations: Conversation[];
  total: number;
}

