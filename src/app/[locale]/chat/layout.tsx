import Header from "@/components/layout/header";
import MainContent from "@/components/layout/sidebar/main-content";
import Sidebar from "@/components/layout/sidebar/sidebar";
import { SidebarProvider } from "@/components/layout/sidebar/sidebar-context";
import { redirect } from "next/navigation";

export default async function ChatLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <Header />
      <Sidebar />
      <MainContent>
        {children}
      </MainContent>
    </SidebarProvider>
  );
}
