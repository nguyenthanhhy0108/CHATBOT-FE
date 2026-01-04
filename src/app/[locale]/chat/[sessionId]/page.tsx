import { ChatPageClient } from "@/features/chat/pages/chat-page-client";

type ChatSessionPageProps = {
  params: Promise<{
    sessionId: string;
  }>;
};

export default async function ChatSessionPage({ params }: ChatSessionPageProps) {
  const { sessionId } = await params;

  return <ChatPageClient initialSessionId={sessionId} />;
}


