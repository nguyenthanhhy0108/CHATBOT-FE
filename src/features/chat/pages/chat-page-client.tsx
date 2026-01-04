"use client";

import { ChatBox } from "@/features/chat/components/chat-box/chat-box";
import { InitialChatBox } from "@/features/chat/components/chat-box/initial-chat-bot";
import { ChatContainer } from "@/features/chat/components/chat-container";
import { useChat } from "@/features/chat/queries/internal/use-chat";
import { useChatHistory } from "@/features/chat/queries/internal/use-chat-history";
import { useRouter } from "@/i18n/navigation";
import { ChatMessage } from "@/types/external/chat";
import { useCallback, useEffect, useState } from "react";

type ChatPageClientProps = {
  initialSessionId?: string;
};

export function ChatPageClient({ initialSessionId }: ChatPageClientProps) {
  const router = useRouter();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(initialSessionId ?? null);
  const [isHistoryLoaded, setIsHistoryLoaded] = useState(false);

  const chatMutation = useChat();
  
  const shouldFetch = !!initialSessionId && !isHistoryLoaded;
  const { data: historyMessages } = useChatHistory(shouldFetch ? initialSessionId : null);

  console.log('Component render:', { 
    sessionId, 
    initialSessionId, 
    messagesCount: messages.length,
    isHistoryLoaded,
    shouldFetch
  });

  useEffect(() => {
    if (historyMessages && historyMessages.length > 0 && !isHistoryLoaded) {
      console.log('Loading history:', historyMessages);
      setMessages(historyMessages);
      setIsHistoryLoaded(true);
    }
  }, [historyMessages, isHistoryLoaded]);

  useEffect(() => {
    if (initialSessionId && initialSessionId !== sessionId) {
      setSessionId(initialSessionId);
    }
  }, [initialSessionId]);

  const handleSubmit = useCallback((value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = { 
      role: "user", 
      content: trimmed, 
      urls: [] 
    };
    
    // Optimistic update
    setMessages((prev) => [...prev, userMessage]);

    chatMutation.mutate(
      {
        sessionId,
        message: trimmed,
      },
      {
        onSuccess: (data) => {
          console.log('Chat response:', data);

          if (data.sessionId && !sessionId) {
            setSessionId(data.sessionId);
            setIsHistoryLoaded(true);
            router.replace(`/chat/${data.sessionId}`);
          }

          // Add assistant message
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content: data.message,
              urls: data.urls,
            } as ChatMessage,
          ]);
        },
        onError: (error) => {
          // Rollback optimistic update
          setMessages((prev) => prev.slice(0, -1));
          console.error('Chat error:', error);
        },
      },
    );
  }, [sessionId, chatMutation, router]);

  return (
    <div className="h-full w-full flex flex-col">
      <ChatContainer isEmpty={!sessionId} className="flex-1 flex flex-col">
        {!sessionId ? (
          <InitialChatBox
            onSubmit={handleSubmit}
            isLoading={chatMutation.isPending}
          />
        ) : (
          <ChatBox
            messages={messages}
            onSubmit={handleSubmit}
            isLoading={chatMutation.isPending}
          />
        )}
      </ChatContainer>
    </div>
  );
}