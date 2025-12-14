"use client"

import { ChatBox } from "@/features/chat/components/chat-box/chat-box";
import { InitialChatBox } from "@/features/chat/components/chat-box/initial-chat-bot";
import { ChatContainer } from "@/features/chat/components/chat-container";
import { useState } from "react";

export function ChatPageClient() {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (value: string) => {
    // Add user message
    const userMessage = { role: 'user' as const, content: value };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate API call to send message and get response
    // In real implementation, this would call your API
    try {
      // TODO: Replace with actual API call
      // const response = await sendMessage(value, sessionId);
      // setSessionId(response.sessionId);
      // setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
      
      // Mock response for now
      setTimeout(() => {
        const mockSessionId = sessionId || `session-${Date.now()}`;
        setSessionId(mockSessionId);
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: 'This is a mock response. Replace with actual API call.' 
        }]);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error sending message:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col">
      <ChatContainer isEmpty={!sessionId} className="flex-1 flex flex-col">
        {!sessionId ? (
          <InitialChatBox onSubmit={handleSubmit} isLoading={isLoading} />
        ) : (
          <ChatBox 
            messages={messages}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        )}
      </ChatContainer>
    </div>
  );
}

