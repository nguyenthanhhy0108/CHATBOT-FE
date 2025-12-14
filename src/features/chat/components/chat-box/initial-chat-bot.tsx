"use client"

import { Button } from "@/components/ui/button";
import { ChatContainer } from "@/features/chat/components/chat-container";
import { ChatInput } from "@/features/chat/components/chat-input";
import { cn } from "@/lib/utils";
import { Loader2, Mic, Plus, Send } from "lucide-react";

interface InitialChatBoxProps {
  onSubmit: (value: string) => void;
  isLoading: boolean;
}

export function InitialChatBox({ onSubmit, isLoading }: InitialChatBoxProps) {
  return (
    <div
      className="md:pt-[10%] pt-[30%]"
    >
      <ChatContainer.Empty 
        title="Where should we begin?"
        description="Ask anything about UIT academy and its programs"
      />
      <div className="flex items-center justify-center w-full flex-1 pb-8 px-4">
        <div className="w-full max-w-4xl">
          <ChatInput onSubmit={onSubmit} isLoading={isLoading} className="relative justify-center border-0 bg-transparent p-0">
            <div className="relative flex items-center w-full max-w-4xl">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute left-2 z-10 shrink-0"
              >
                <Plus className="h-5 w-5" />
              </Button>
              <ChatInput.Field 
                placeholder="Ask anything"
                className={cn(
                  "pl-10 pr-24 h-14 rounded-lg text-base w-full",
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
                  type="button"
                  variant="default"
                  size="icon"
                  className="shrink-0 rounded-full"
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
        </div>
      </div>
    </div>
  );
}

