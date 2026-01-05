import { useState, useRef, useEffect } from "react"
import { Search, Check, ChevronRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { MessageSquare, Archive, VolumeX, User, Upload, X, Trash2 } from "lucide-react"
import filterIcon from "@/assets/icons/filter.svg"
import checksIcon from "@/assets/icons/checks.svg"
import image3 from "@/assets/images/image-3.png"
import image4 from "@/assets/images/image-4.jpg"
import image5 from "@/assets/images/image-5.jpg"
import newMessageIcon from "@/assets/icons/new_message.svg"

type Conversation = {
  id: number
  name: string
  message: string
  time: string
  status: "read" | "unread" | "delivered"
  image: string
  active?: boolean
  unread?: boolean
  archived?: boolean
}

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: "Daniel CH",
    message: "Thanks for the explanation",
    time: "2 hour ago",
    status: "read",
    active: true,
    image: image3,
    unread: false,
    archived: false,
  },
  {
    id: 2,
    name: "Yomi Immanuel",
    message: "Let's do a quick call after lu",
    time: "3 hour ago",
    status: "unread",
    image: image4,
    unread: false,
    archived: false,
  },
  {
    id: 3,
    name: "Bianca Nubia",
    message: "anytime! my pleasure~",
    time: "4 hour ago",
    status: "read",
    image: image5,
    unread: false,
    archived: false,
  },
  {
    id: 4,
    name: "Zender Lowre",
    message: "Okay cool, that make sense",
    time: "4 hour ago",
    status: "read",
    image: "/placeholder.svg?height=48&width=48",
    unread: false,
    archived: false,
  },
  {
    id: 5,
    name: "Palmer Dian",
    message: "Thanks, Jonas! That helps 😊",
    time: "5 hour ago",
    status: "read",
    image: "/placeholder.svg?height=48&width=48",
    unread: false,
    archived: false,
  },
  {
    id: 6,
    name: "Yuki Tanaka",
    message: "Have you watch the new season of Danm...",
    time: "12 hour ago",
    status: "delivered",
    image: "/placeholder.svg?height=48&width=48",
    unread: false,
    archived: false,
  },
]

const contacts = [
  {
    id: 1,
    name: "Adrian Kurt",
    email: "adrian.kurt@example.com",
    image: image3,
  },
  {
    id: 2,
    name: "Bianca Lofre",
    email: "bianca.lofre@example.com",
    image: image4,
  },
  {
    id: 3,
    name: "Diana Sayu",
    email: "diana.sayu@example.com",
    image: image5,
  },
  {
    id: 4,
    name: "Palmer Dian",
    email: "palmer.dian@example.com",
    image: image3,
  },
  {
    id: 5,
    name: "Sam Kohler",
    email: "sam.kohler@example.com",
    image: image4,
  },
  {
    id: 6,
    name: "Yuki Tanaka",
    email: "yuki.tanaka@example.com",
    image: image5,
  },
  {
    id: 7,
    name: "Zender Lowre",
    email: "zender.lowre@example.com",
    image: image3,
  },
]

function NewMessagePopUp({ onClose, buttonRef }: { onClose: () => void; buttonRef: React.RefObject<HTMLButtonElement | null> }) {
  const popupRef = useRef<HTMLDivElement>(null)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (
        popupRef.current &&
        !popupRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [onClose, buttonRef])

  const filteredContacts = contacts.filter((contact) => {
    const query = searchQuery.toLowerCase()
    return (
      contact.name.toLowerCase().includes(query) ||
      contact.email.toLowerCase().includes(query)
    )
  })

  return (
    <div
      ref={popupRef}
      className="absolute top-[38px] right-0 w-[273px] h-[440px] bg-white rounded-[16px] p-[12px] z-50 flex flex-col shadow-[4px_-2px_12px_4px_rgba(0,0,0,0.06)]"
    >
      
      <h2 className="text-[16px] font-[500] text-slate-900">New Message</h2>

      <div className="relative my-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
        <Input
          type="text"
          placeholder="Search name or email"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="
            h-[32px] w-full
            pl-[36px] pr-3
            rounded-[10px]
            border border-[#E8E5DF]
            bg-white
            text-sm
            focus-visible:ring-0
            focus-visible:outline-none
            focus-visible:border-[#1E9A80]
          "
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1">
          {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center gap-3 px-2 h-[44px] rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <Avatar className="size-[32px] rounded-full shrink-0">
                  <AvatarImage 
                    src={contact.image || "/placeholder.svg"} 
                    className="object-cover"
                  />
                  <AvatarFallback className="text-slate-700 font-semibold">
                    {contact.name[0]}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium text-slate-900 text-sm">
                  {contact.name}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export function ConversationList() {
  const [isNewMessageModalOpen, setIsNewMessageModalOpen] = useState(false)
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleToggleNewMessageModal = () => {
    setIsNewMessageModalOpen((prev) => !prev)
  }

  const handleMarkAsUnread = (chatId: number) => {
    setConversations((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, unread: !chat.unread } : chat
      )
    )
  }

  const handleArchive = (chatId: number) => {
    setConversations((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, archived: !chat.archived } : chat
      )
    )
  }

  return (
    <div className="flex flex-col w-[400px] h-full p-[24px] gap-[24px] bg-white rounded-3xl">
      <div className="flex flex-col gap-[24px]">
        <div className="flex items-center justify-between relative">
          <h2 className="w-[118px] h-[30px] font-inter text-[20px] font-semibold leading-[30px] tracking-normal text-[#111625]">
            All Message
          </h2>
          <Button
            onClick={handleToggleNewMessageModal}
            ref={buttonRef}
            size="sm"
            className="
              w-[134px] h-8
              px-2
              gap-1.5
              rounded-lg
              border border-[#1E9A80]
              bg-[linear-gradient(0deg,#1E9A80,#1E9A80),linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0)_100%)]
              shadow-[inset_0px_1px_0px_1px_rgba(255,255,255,0.12)]
              hover:opacity-90
            "
          >
            <img src={newMessageIcon} alt="New Message" width={18} height={18} />
            <span className="text-sm font-semibold">New Message</span>
          </Button>
          {isNewMessageModalOpen && <NewMessagePopUp onClose={() => setIsNewMessageModalOpen(false)} buttonRef={buttonRef} />}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group w-[296px] h-[40px]">
            <Search className="absolute left-[10px] top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-primary transition-colors" />

            <Input
              placeholder="Search in message"
              className="
                h-[40px] w-full
                pl-[32px] pr-[5px]
                py-[10px]
                rounded-[10px]
                border border-[#E8E5DF]
                bg-white
                text-sm
                focus-visible:ring-0
                focus-visible:outline-none
              "
            />
          </div>

          <Button
            variant="outline"
            size="icon"
            className="
              w-10 h-10
              rounded-[10px]   
              p-2.5 
              gap-2.5 
              border border-[#E8E5DF]
              bg-white
              hover:bg-slate-50
              shrink-0
              opacity-100
            "
          >
            <img src={filterIcon} alt="Filter" width={20} height={20} />
          </Button>

        </div>
      </div>

      <div className="overflow-y-auto">
        <div className="space-y-1">
          {conversations.map((chat) => (
            <ContextMenu key={chat.id}>
              <ContextMenuTrigger asChild>
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors relative",
                    chat.active ? "bg-[#F3F3EE]" : "hover:bg-slate-50",
                    chat.unread && "pl-20",
                    chat.archived && "pr-20"
                  )}
                >
                  {chat.unread && (
                    <div className="absolute left-[2px] top-1/2 -translate-y-1/2">
                      <div className="w-16 h-16 rounded-lg bg-[#1E9A80] flex flex-col items-center justify-center gap-1 shadow-sm">
                        <MessageSquare className="size-5 text-white" />
                        <span className="text-[10px] font-medium text-white">Unread</span>
                      </div>
                    </div>
                  )}

                  <Avatar className="w-10 h-10 rounded-full shrink-0 opacity-100 overflow-hidden">
                    <AvatarImage 
                      src={chat.image || "/placeholder.svg"} 
                      className="object-cover object-[center_top]"
                    />
                    <AvatarFallback className="text-slate-700 font-semibold">
                      {chat.name[0]}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-900 text-sm truncate">{chat.name}</span>
                      {chat.time && (
                        <span className="text-[11px] text-slate-400 font-medium whitespace-nowrap shrink-0 ml-2">{chat.time}</span>
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={cn(
                          "text-sm truncate flex-1",
                          chat.status === "unread" 
                            ? "text-slate-900 font-semibold" 
                            : "text-slate-500 font-normal",
                        )}
                      >
                        {chat.message}
                      </p>
                      <div className="flex flex-col items-end gap-0.5 shrink-0">
                        {chat.status === "read" && (
                          <img src={checksIcon} alt="Read" width={14} height={14} className="mt-0.5" />
                        )}
                        {chat.status === "delivered" && (
                          <Check className="size-3.5 text-slate-400" />
                        )}
                      </div>
                    </div>
                  </div>

                  {chat.archived && (
                    <div className="absolute right-[2px] top-1/2 -translate-y-1/2">
                      <div className="w-16 h-16 rounded-lg bg-[#1E9A80] flex flex-col items-center justify-center gap-1 shadow-sm">
                        <Archive className="size-5 text-white" />
                        <span className="text-[10px] font-medium text-white">Archive</span>
                      </div>
                    </div>
                  )}
                </div>
              </ContextMenuTrigger>
              <ContextMenuContent
                className="w-56 rounded-xl p-2 shadow-lg border border-slate-200 bg-white"
              >
                <ContextMenuItem 
                  className="rounded-lg gap-3 py-2.5 px-3 cursor-pointer"
                  onClick={() => handleMarkAsUnread(chat.id)}
                >
                  <MessageSquare className="size-4 text-slate-500" />
                  <span className="font-medium text-slate-900 text-sm">
                    {chat.unread ? "Mark as read" : "Mark as unread"}
                  </span>
                </ContextMenuItem>
                <ContextMenuItem 
                  className="rounded-lg gap-3 py-2.5 px-3 cursor-pointer"
                  onClick={() => handleArchive(chat.id)}
                >
                  <Archive className="size-4 text-slate-500" />
                  <span className="font-medium text-slate-900 text-sm">
                    {chat.archived ? "Unarchive" : "Archive"}
                  </span>
                </ContextMenuItem>
                <ContextMenuItem className="rounded-lg gap-3 py-2.5 px-3 cursor-pointer">
                  <VolumeX className="size-4 text-slate-500" />
                  <span className="font-medium text-slate-900 text-sm flex-1">Mute</span>
                  <ChevronRight className="size-4 text-slate-400" />
                </ContextMenuItem>
                <ContextMenuSeparator className="bg-slate-100 my-1" />
                <ContextMenuItem className="rounded-lg gap-3 py-2.5 px-3 cursor-pointer">
                  <User className="size-4 text-slate-500" />
                  <span className="font-medium text-slate-900 text-sm">Contact info</span>
                </ContextMenuItem>
                <ContextMenuItem className="rounded-lg gap-3 py-2.5 px-3 cursor-pointer">
                  <Upload className="size-4 text-slate-500" />
                  <span className="font-medium text-slate-900 text-sm">Export chat</span>
                </ContextMenuItem>
                <ContextMenuItem className="rounded-lg gap-3 py-2.5 px-3 cursor-pointer">
                  <X className="size-4 text-slate-500" />
                  <span className="font-medium text-slate-900 text-sm">Clear chat</span>
                </ContextMenuItem>
                <ContextMenuItem 
                  className="rounded-lg gap-3 py-2.5 px-3 cursor-pointer text-red-500 focus:text-red-600 focus:bg-red-50"
                  variant="destructive"
                >
                  <Trash2 className="size-4" />
                  <span className="font-medium text-sm">Delete chat</span>
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          ))}
        </div>
      </div>
    </div>
  )
}
