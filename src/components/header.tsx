import { Search, Bell, Settings, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import messageIcon from "@/assets/icons/message.svg"
import ellipseIcon from "@/assets/icons/Ellipse 21.svg"

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white rounded-[16px] h-[56px] shrink-0">
      {/* Message Button */}
      <div className="flex items-center gap-2 py-1.5">
        <img src={messageIcon} alt="Message" width={20} height={20} />
        <span className="font-medium text-slate-700 text-sm">Message</span>
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center gap-2">

        {/* Search Bar - Centered */}
        <div className="flex items-center justify-center">
          <div className="relative flex items-center gap-2 w-[300px] h-8 rounded-[10px] border border-[#E8E5DF] px-[10px] pr-1">
            <Search className="size-4 text-slate-400" />

            <Input
              className="h-full border-none p-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-slate-400"
              placeholder="Search"
            />

            <div className="flex items-center gap-1 text-[10px] font-medium text-slate-400 bg-slate-100 rounded px-2 py-1">
              <span>⌘</span>
              <span>K</span>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="size-8 rounded-lg border border-[#E8E5DF] bg-white text-slate-600 hover:bg-slate-100"
        >
          <Bell className="size-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="size-8 rounded-lg border border-[#E8E5DF] bg-white text-slate-600 hover:bg-slate-100"
        >
          <Settings className="size-4" />
        </Button>

        <div className="flex items-center gap-[8px] px-2 py-1 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
          <Avatar className="size-8">
            <AvatarImage src={ellipseIcon} />
            <AvatarFallback>DC</AvatarFallback>
          </Avatar>
          <ChevronDown className="size-4 text-slate-400" />
        </div>
      </div>
    </header>
  )
}
