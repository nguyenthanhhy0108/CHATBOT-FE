"use client";

import { ChatBox } from "@/features/chat/components/chat-box/chat-box";
import { InitialChatBox } from "@/features/chat/components/chat-box/initial-chat-bot";
import { ChatContainer } from "@/features/chat/components/chat-container";
import { useEffect, useState } from "react";
import { useChat, type ChatMessage } from "@/features/chat/queries/use-chat";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useChatHistory } from "@/features/chat/queries/use-chat-history";

type ChatPageClientProps = {
  initialSessionId?: string;
};

export function ChatPageClient({ initialSessionId }: ChatPageClientProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(initialSessionId ?? null);

  const chatMutation = useChat();
  const { data: historyMessages, isSuccess: isHistoryLoaded } = useChatHistory(sessionId);

  // 如果从带 sessionId 的路由进入，将来可以在这里根据 sessionId 预加载历史消息
  useEffect(() => {
    if (initialSessionId) {
      setSessionId(initialSessionId);
    }
  }, [initialSessionId]);

  // 当处于某个会话页面且历史消息加载成功时，初始化本地消息列表
  useEffect(() => {
    if (isHistoryLoaded && historyMessages && historyMessages.length > 0) {
      setMessages(historyMessages);
    }
  }, [isHistoryLoaded, historyMessages]);

  const handleSubmit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;

    // 先把用户消息乐观加入本地列表
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);

    chatMutation.mutate(
      {
        sessionId,
        message: trimmed,
      },
      {
        onSuccess: (data) => {
          // 用后端返回的 sessionId 更新当前会话
          if (data.sessionId) {
            setSessionId(data.sessionId);

            // 使用 locale-aware 的 router，直接 push 相对路径，Next-intl 会自动加上当前 locale 前缀
            // 目标最终为: /{locale}/chat/{sessionId} 例如 /en/chat/xxx
            router.push(`/chat/${data.sessionId}`);
          }

          // 后端只返回当前 AI 回复，不返回整个历史
          // 在本地消息列表中追加一条 assistant 消息
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content: data.message,
            },
          ]);
        },
        onError: (error) => {
          // 失败时简单地移除刚刚添加的用户消息，保持 UI 干净
          setMessages((prev) => prev.slice(0, -1));
          console.error(error);
        },
      },
    );
  };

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
