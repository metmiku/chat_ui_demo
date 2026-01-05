import { Sidebar } from "@/components/sidebar"
import { ConversationList } from "@/components/conversation-list"
import { ChatWindow } from "@/components/chat-window"
import { Header } from "@/components/header"

function App() {
  return (
    <div className="flex h-screen w-full bg-[#F3F3EE] py-[12px] overflow-hidden">
      {/* Left Navigation Sidebar */}
      <Sidebar />

      <div className="flex flex-col flex-1 pr-4 gap-4 overflow-hidden">
        {/* Top Header */}
        <Header />

        <main className="flex flex-1 gap-4 overflow-hidden">
          {/* Middle Conversation List */}
          <ConversationList />

          {/* Right Chat Window */}
          <ChatWindow />
        </main>
      </div>
    </div>
  )
}

export default App
