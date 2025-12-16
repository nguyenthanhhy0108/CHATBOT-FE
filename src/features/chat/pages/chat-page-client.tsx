"use client";

import { ChatBox } from "@/features/chat/components/chat-box/chat-box";
import { InitialChatBox } from "@/features/chat/components/chat-box/initial-chat-bot";
import { ChatContainer } from "@/features/chat/components/chat-container";
import { useUserDetails } from "@/features/user/queries/user-user";
import { useState } from "react";

export function ChatPageClient() {
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
    isFetching: isUserFetching,
    isSuccess: isUserSuccess,
  } = useUserDetails();

  if (isUserLoading) {
    return <div>Loading user...</div>;
  }

  if (isUserError) {
    return <div>You must login to use chat</div>;
  }

  const handleSubmit = async (value: string) => {
    setMessages(prev => [...prev, { role: "user", content: value }]);
    setIsChatLoading(true);

    try {
      setTimeout(() => {
        const mockSessionId = sessionId || `session-${Date.now()}`;
        setSessionId(mockSessionId);
        setMessages(prev => [
          ...prev,
          { role: "assistant", content: "This is a mock response." },
        ]);
        setIsChatLoading(false);
      }, 1000);
    } catch (e) {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col">
      <ChatContainer isEmpty={!sessionId} className="flex-1 flex flex-col">
        {!sessionId ? (
          <InitialChatBox onSubmit={handleSubmit} isLoading={isChatLoading} />
        ) : (
          <ChatBox
            messages={messages}
            onSubmit={handleSubmit}
            isLoading={isChatLoading}
          />
        )}
        {isUserFetching && (
          <div className="text-xs text-muted">Refreshing user session…</div>
        )}
      </ChatContainer>
    </div>
  );
}
