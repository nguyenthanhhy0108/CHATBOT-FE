import { Conversation, ConversationListResponse } from '../types/conversation';

// Mock data for conversations
const mockConversations: Conversation[] = [
  {
    id: '1',
    title: 'How to implement React Query?',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    messageCount: 5,
  },
  {
    id: '2',
    title: 'Best practices for TypeScript',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    updatedAt: new Date(Date.now() - 20 * 60 * 60 * 1000),
    messageCount: 12,
  },
  {
    id: '3',
    title: 'Understanding Next.js App Router',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    messageCount: 8,
  },
  {
    id: '4',
    title: 'CSS Grid vs Flexbox',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
    updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    messageCount: 15,
  },
  {
    id: '5',
    title: 'Machine Learning basics',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 2 weeks ago
    updatedAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000),
    messageCount: 20,
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const conversationService = {
  async getConversations(): Promise<ConversationListResponse> {
    await delay(300); // Simulate network delay
    return {
      conversations: mockConversations.sort(
        (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()
      ),
      total: mockConversations.length,
    };
  },

  async getConversationById(id: string): Promise<Conversation | null> {
    await delay(200);
    return mockConversations.find((conv) => conv.id === id) || null;
  },

  async createConversation(title: string): Promise<Conversation> {
    await delay(300);
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title,
      createdAt: new Date(),
      updatedAt: new Date(),
      messageCount: 0,
    };
    mockConversations.unshift(newConversation);
    return newConversation;
  },

  async deleteConversation(id: string): Promise<boolean> {
    await delay(200);
    const index = mockConversations.findIndex((conv) => conv.id === id);
    if (index !== -1) {
      mockConversations.splice(index, 1);
      return true;
    }
    return false;
  },

  async updateConversationTitle(id: string, title: string): Promise<Conversation | null> {
    await delay(200);
    const conversation = mockConversations.find((conv) => conv.id === id);
    if (conversation) {
      conversation.title = title;
      conversation.updatedAt = new Date();
      return conversation;
    }
    return null;
  },
};

