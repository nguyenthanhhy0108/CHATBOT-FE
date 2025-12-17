import { ChatPageClient } from "@/features/chat/pages/chat-page-client";

type ChatSessionPageProps = {
  params: Promise<{
    sessionId: string;
  }>;
};

export default async function ChatSessionPage({ params }: ChatSessionPageProps) {
  // 在 Next 16 App Router 中，params 是 Promise，需要先 await 再取值
  const { sessionId } = await params;

  return <ChatPageClient initialSessionId={sessionId} />;
}


