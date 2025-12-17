import { ChatPageClient } from "@/features/chat/pages/chat-page-client";

export default function Page() {
  // 无 sessionId 时，渲染「新对话」入口页
  return <ChatPageClient />;
}
