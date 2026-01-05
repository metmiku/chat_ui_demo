import { useState } from "react"
import { Search, Phone, Video, MoreHorizontal, Mic, Smile, Paperclip, Send, CheckCheck, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import image1 from "@/assets/images/image-one.png"
import image2 from "@/assets/images/image-2.png"
import image3 from "@/assets/images/image-3.png"
import image4 from "@/assets/images/image-4.jpg"
import image5 from "@/assets/images/image-5.jpg"
import pdfIcon from "@/assets/icons/pdf_icon.svg"
import figIcon from "@/assets/icons/figma.svg"
import aiIcon from "@/assets/icons/illustrator.svg"
import asanaIcon from "@/assets/icons/asana.svg"
import trelloIcon from "@/assets/icons/trello.svg"
import notionIcon from "@/assets/icons/notion.svg"
import basecampIcon from "@/assets/icons/base_camp.svg"

const messages = [
  {
    id: 1,
    text: "Hey, Dan",
    sender: "other",
    time: "10:17 AM",
  },
  {
    id: 2,
    text: "Can you help with with the last task on basecamp, please?",
    sender: "other",
    time: "10:17 AM",
  },
  {
    id: 3,
    text: "I'm little bit confused with the task.. 😋",
    sender: "other",
    time: "10:17 AM",
  },
  {
    id: 4,
    text: "it's done already, no worries!",
    sender: "me",
    time: "10:22 AM",
    status: "read",
  },
  {
    id: 5,
    text: "what...",
    sender: "other",
    time: "10:32 AM",
  },
  {
    id: 6,
    text: "Really?! Thank you so much! 😍",
    sender: "other",
    time: "10:32 AM",
  },
  {
    id: 7,
    text: "anytime! my pleasure~",
    sender: "me",
    time: "11:01 AM",
    status: "read",
    reaction: "❣️",
  },
]

const contactInfo = {
  name: "Daniel CH",
  email: "Dnielch@shipz.com",
  image: image3,
  status: "Online",
}

const mediaItems = {
  May: [
    { id: 1, url: image1, type: "image" },
    { id: 2, url: image5, type: "image" },
    { id: 3, url: image3, type: "image" },
    { id: 4, url: image4, type: "image" },
    { id: 5, url: image5, type: "image" },
    { id: 6, url: image5, type: "image" },
  ],
  April: [
    { id: 7, url: image4, type: "image" },
    { id: 8, url: image5, type: "image" },
    { id: 9, url: image1, type: "image" },
  ],
}

const links = {
  May: [
    {
      id: 1,
      name: "Basecamp",
      url: "https://basecamp.net/",
      description: "Discover thousands of premium UI kits, templates, and design resources tailored for designers, developers, and...",
      icon: basecampIcon,
    },
    {
      id: 2,
      name: "Notion",
      url: "https://notion.com/",
      description: "A new tool that blends your everyday work apps into one. It's the all-in-one workspace for you and your team.",
      icon: notionIcon,
    },
    {
      id: 3,
      name: "Asana",
      url: "https://asana.com/",
      description: "Work anytime, anywhere with Asana. Keep remote and distributed teams, and your entire organization, focused...",
      icon: asanaIcon,
    },
    {
      id: 4,
      name: "Trello",
      url: "https://trello.com/",
      description: "Make the impossible, possible with Trello. The ultimate teamwork project management tool. Start up board in se...",
      icon: trelloIcon,
    },
  ],
}

const documents = {
  May: [
    {
      id: 1,
      name: "Document Requirement.pdf",
      type: "pdf",
      pages: 10,
      size: "16 MB",
      icon: pdfIcon,
    },
    {
      id: 2,
      name: "User Flow.pdf",
      type: "pdf",
      pages: 7,
      size: "32 MB",
      icon: pdfIcon,
    },
    {
      id: 3,
      name: "Existing App.fig",
      type: "fig",
      size: "213 MB",
      icon: figIcon,
    },
    {
      id: 4,
      name: "Product Illustrations.ai",
      type: "ai",
      size: "72 MB",
      icon: aiIcon,
    },
    {
      id: 5,
      name: "Quotation-Hikariworks-May.pdf",
      type: "pdf",
      pages: 2,
      size: "329 KB",
      icon: pdfIcon,
    },
  ],
}

const chat = {
  image: image3,
  name: "FC",
}

function ContactInfoSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [activeTab, setActiveTab] = useState("media")

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="right" 
        className="w-[450px] sm:max-w-[450px] p-0 overflow-y-auto h-[calc(100vh-24px)] top-[12px] bottom-[12px] right-[12px] rounded-[24px]"
        showCloseButton={false}
      >

        <SheetHeader className="px-6 pt-6 pb-[10px]">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-[20px] font-semibold">Contact Info</SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 rounded-lg"
              onClick={() => onOpenChange(false)}
            >
              <X className="size-[24px] text-slate-500" />
            </Button>
          </div>
        </SheetHeader>


        <div className="px-6 py-2 flex flex-col items-center">
          <Avatar className="w-20 h-20 rounded-full mb-4">
            <AvatarImage 
              src={contactInfo.image} 
              className="object-cover"
            />
            <AvatarFallback className="text-slate-700 font-semibold text-lg">
              {contactInfo.name[0]}
            </AvatarFallback>
          </Avatar>
          <h3 className="font-bold text-slate-900 text-base mb-1">{contactInfo.name}</h3>
          <p className="text-sm text-slate-500">{contactInfo.email}</p>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <Button
            variant="outline"
            className="flex-1 h-[32px] rounded-lg border border-[#E8E5DF] bg-white hover:bg-slate-50"
          >
            <Phone className="size-[16px]" />
            Audio
          </Button>
          <Button
            variant="outline"
            className="flex-1 h-[32px] rounded-lg border border-[#E8E5DF] bg-white hover:bg-slate-50"
          >
            <Video className="size-[16px]" />
            Video
          </Button>
        </div>

          <div className="px-6">
            <div className="inline-flex bg-[#F3F3EE] rounded-lg h-auto p-1 gap-1">
              <button
                onClick={() => setActiveTab("media")}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors border-none shadow-none",
                  activeTab === "media"
                    ? "bg-white text-slate-900"
                    : "text-slate-400"
                )}
              >
                Media
              </button>
              <button
                onClick={() => setActiveTab("link")}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors border-none shadow-none",
                  activeTab === "link"
                    ? "bg-white text-slate-900"
                    : "text-slate-400"
                )}
              >
                Link
              </button>
              <button
                onClick={() => setActiveTab("docs")}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors border-none shadow-none",
                  activeTab === "docs"
                    ? "bg-white text-slate-900"
                    : "text-slate-400"
                )}
              >
                Docs
              </button>
            </div>

            {activeTab === "media" && (
              <div className="mt-4 space-y-3">
                {Object.entries(mediaItems).map(([month, items]) => (
                  <div key={month}>
                    <h4 className="text-sm font-semibold text-slate-600 mb-2 bg-[#F3F3EE] rounded-lg p-2 px-3">{month}</h4>
                    <div className="grid grid-cols-4 gap-2">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="aspect-square rounded-lg bg-slate-100 overflow-hidden"
                        >
                          <img
                            src={item.url}
                            alt={`Media ${item.id}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "link" && (
              <div className="mt-4 space-y-6">
                {Object.entries(links).map(([month, items]) => (
                  <div key={month}>
                    <h4 className="text-sm font-semibold text-slate-600 mb-2 bg-[#F3F3EE] rounded-lg p-2 px-3">{month}</h4>
                    <div className="space-y-3">
                      {items.map((link) => (
                        <div
                          key={link.id}
                          className="flex items-start gap-3 rounded-lg hover:bg-slate-50 cursor-pointer max-h-[60px] h-[60px] min-h-[60px]"
                        >
                          <div className="size-[60px] rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                            <img src={link.icon} alt={link.name} className="size-[60px]" />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center h-full">
                            <p className="text-[13px] text-black truncate leading-4 mb-[2px]">{link.url}</p>
                            <p className="text-xs text-slate-400 line-clamp-2 leading-4">{link.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "docs" && (
              <div className="mt-4 space-y-3">
                {Object.entries(documents).map(([month, items]) => (
                  <div key={month}>
                    <h4 className="text-sm font-semibold text-slate-600 mb-2 bg-[#F3F3EE] rounded-lg p-2 px-3">{month}</h4>
                    <div className="space-y-3">
                      {items.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-start gap-3 rounded-lg hover:bg-slate-50 cursor-pointer max-h-[60px] h-[60px] min-h-[60px]"
                        >
                          <div className="size-[60px] rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                            <img src={doc.icon} alt={doc.type} className="size-[60px]" />
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col justify-center h-full">
                            <p className="text-[13px] text-black truncate leading-4 mb-[2px]">{doc.name}</p>
                            <p className="text-xs text-slate-400 line-clamp-2 leading-4">
                              {doc.pages && `${doc.pages} pages • `}
                              {doc.size} • {doc.type}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
      </SheetContent>
    </Sheet>
  )
}

export function ChatWindow() {
  const [isContactInfoOpen, setIsContactInfoOpen] = useState(false)

  return (
    <>
      <div className="
        w-[928px] h-full
        rounded-[24px]        
        p-3                   
        bg-white              
        opacity-100           
        flex flex-col flex-1   
        overflow-hidden
        relative
      ">
        <header className="flex items-center justify-between px-6 py-4 shrink-0">
          <div className="flex items-center gap-4">
            <Avatar className="w-10 h-10 rounded-full shrink-0 overflow-hidden">
              <AvatarImage 
                src={chat.image} 
                className="object-cover object-[center_top]"
              />
              <AvatarFallback className="text-slate-700 font-semibold">
                {chat.name}
              </AvatarFallback>
            </Avatar>
            <div 
              className="cursor-pointer"
              onClick={() => setIsContactInfoOpen(true)}
            >
              <h3 className="font-bold text-slate-900 text-sm leading-none mb-1">Daniel CH</h3>
              <p className="text-xs font-semibold text-[#1E9A80]">Online</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="size-8 rounded-lg border border-[#E8E5DF] bg-white text-slate-600 hover:bg-slate-100"
            >
              <Search className="size-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="size-8 rounded-lg border border-[#E8E5DF] bg-white hover:bg-slate-100 text-slate-600"
            >
              <Phone className="size-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="size-8 rounded-lg border border-[#E8E5DF] bg-white hover:bg-slate-100 text-slate-600"
            >
              <Video className="size-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="size-8 rounded-lg border border-[#E8E5DF] bg-white hover:bg-slate-100 text-slate-600"
            >
              <MoreHorizontal className="size-4" />
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 bg-[#F3F3EE] rounded-[16px] flex flex-col justify-end min-h-0">
          <div className="space-y-4">
            <div className="flex justify-center my-6">
              <span className="px-4 py-1.5 bg-white text-[11px] font-bold text-slate-400 rounded-full border border-slate-100 shadow-sm">
                Today
              </span>
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn("flex flex-col max-w-[70%]", msg.sender === "me" ? "ml-auto items-end" : "items-start")}
              >
                <div
                  className={cn(
                    "relative group font-inter font-normal text-xs leading-4 tracking-normal text-[#1C1C1C] transition-all",
                    msg.sender === "me"
                      ? "bg-[#F0FDF4]"
                      : "bg-white border border-slate-100",
                  )}
                  style={
                    msg.sender === "me"
                      ? {
                          width: '186px',
                          minHeight: '40px',
                          padding: '12px',
                          gap: '10px',
                          borderRadius: '12px 12px 4px 12px',
                        }
                      : {
                          width: '356px',
                          minHeight: '40px',
                          padding: '12px',
                          gap: '10px',
                          borderRadius: '12px 12px 12px 4px',
                        }
                  }
                >
                  {msg.text}
                  {msg.reaction && (
                    <div className="absolute -bottom-4 -left-1 text-xs scale-125 select-none drop-shadow-sm">
                      {msg.reaction}
                    </div>
                  )}
                </div>
                <div className={cn("flex items-center gap-1.5 mt-1.5 px-1", msg.sender === "me" ? "flex-row-reverse" : "")}>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{msg.time}</span>
                  {msg.sender === "me" && (
                    <CheckCheck className={cn("size-3.5", msg.status === "read" ? "text-primary" : "text-slate-300")} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="pt-8 shrink-0">
          <div 
            className="relative flex items-center bg-white border border-[#E8E5DF] rounded-full"
            style={{
              height: '40px',
              gap: '4px',
              paddingTop: '12px',
              paddingRight: '4px',
              paddingBottom: '12px',
              paddingLeft: '16px',
            }}
          >
            <Input
              className="flex-1 border-none bg-transparent shadow-none focus-visible:ring-0 p-0 h-[36px] placeholder:text-[#8796AF] font-[12px]"
              placeholder="Type any message..."
            />
            <div className="flex items-center gap-[10px] shrink-0">
              <Button variant="ghost" size="icon" className="size-[24px] rounded-xl text-black hover:bg-slate-50">
                <Mic className="size-[16px]" />
              </Button>
              <Button variant="ghost" size="icon" className="size-[24px] rounded-xl text-black hover:bg-slate-50">
                <Smile className="size-[16px]" />
              </Button>
              <Button variant="ghost" size="icon" className="size-[24px] rounded-xl text-black hover:bg-slate-50">
                <Paperclip className="size-[16px]" />
              </Button>
              <Button
                size="icon"
                className="
                  w-[32px] h-[32px]                 
                  rounded-full           
                  bg-primary             
                  hover:bg-primary/90    
                  text-white
                  ml-1
                  flex items-center justify-center
                  gap-2.5                 
                  opacity-100
                  px-[10px] py-[8px]     
                "
              >
                <Send className="w-5 h-5" />
              </Button>

            </div>
          </div>
        </div>
      </div>

      <ContactInfoSheet open={isContactInfoOpen} onOpenChange={setIsContactInfoOpen} />
    </>
  )
}
