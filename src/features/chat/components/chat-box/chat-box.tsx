"use client"

import { Button } from "@/components/ui/button";
import { ChatContainer } from "@/features/chat/components/chat-container";
import { ChatInput } from "@/features/chat/components/chat-input";
import { ChatMessage } from "@/features/chat/components/chat-message";
import { cn } from "@/lib/utils";
import { Loader2, Mic, Plus, Send } from "lucide-react";
import { useEffect, useRef } from "react";

interface ChatBoxProps {
  messages: Array<{ role: 'user' | 'assistant'; content: string; urls: string[] }>;
  onSubmit: (value: string) => void;
  isLoading: boolean;
}

export function ChatBox({ messages, onSubmit, isLoading }: ChatBoxProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  console.log('ChatBox messages', messages);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="relative flex flex-col h-[calc(100vh-3.5rem)]">
      <ChatContainer.Messages>
        {messages.map((message, index) => (
          <ChatMessage key={index} role={message.role}>
            <ChatMessage.Content>
              <ChatMessage.Bubble>
                <ChatMessage.Text>{message.content}</ChatMessage.Text>
                <ChatMessage.Urls>{message.urls}</ChatMessage.Urls>
              </ChatMessage.Bubble>
            </ChatMessage.Content>
          </ChatMessage>
        ))}
        {isLoading && (
          <ChatMessage role="assistant">
            <ChatMessage.Loading />
          </ChatMessage>
        )}
        <div ref={messagesEndRef} />
      </ChatContainer.Messages>
      
      <div className="flex items-center justify-center w-full pb-8 px-4 mt-auto">
        <div className="w-full max-w-4xl">
          <ChatInput onSubmit={onSubmit} isLoading={isLoading} className="relative justify-center border-0 bg-transparent p-0">
            <div className="relative flex items-center w-full max-w-4xl">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute left-2 z-10 shrink-0 hover:bg-secondary"
              >
                <Plus className="h-5 w-5" />
              </Button>
              <ChatInput.Field 
                placeholder="Ask anything"
                className={cn(
                  "pl-15 pr-24 h-14 rounded-lg text-base w-full",
                  "bg-muted/50 border-border"
                )}
              />
              <div className="absolute right-2 flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="shrink-0"
                >
                  <Mic className="h-5 w-5" />
                </Button>
                <Button
                  type="submit"
                  variant="default"
                  size="icon"
                  className="shrink-0 rounded-full"
                  disabled={isLoading}
                >
                  {
                    isLoading 
                    ? <Loader2 className="h-5 w-5 animate-spin" /> 
                    : <Send className="h-5 w-5" />
                  }
                </Button>
              </div>
            </div>
          </ChatInput>
          <div 
            className="flex justify-center border-0 bg-transparent pt-3 text-secondary-foreground text-sm"
          >
            Assistant can make mistakes. Check important info.
          </div>
        </div>
      </div>
    </div>
  );
}