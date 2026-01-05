import { useState, useRef, useEffect } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import containerIcon from "@/assets/icons/Container.svg"
import menuSidebarIcon from "@/assets/icons/_menu Sidebar.svg"
import menuSidebar1Icon from "@/assets/icons/_menu Sidebar (1).svg"
import menuSidebar2Icon from "@/assets/icons/_menu Sidebar (2).svg"
import menuSidebar3Icon from "@/assets/icons/_menu Sidebar (3).svg"
import menuSidebar4Icon from "@/assets/icons/_menu Sidebar (4).svg"
import menuSidebar5Icon from "@/assets/icons/_menu Sidebar (5).svg"
import ellipseIcon from "@/assets/icons/Ellipse 21.svg"
import backButtonIcon from "@/assets/icons/back_button.svg"
import editButtonIcon from "@/assets/icons/edit_button.svg"
import themeIcon from "@/assets/icons/themes.svg"
import giftIcon from "@/assets/icons/gift.svg"
import logoutIcon from "@/assets/icons/logout.svg"

const navItems = [
  { icon: menuSidebarIcon, label: "Home" },
  { icon: menuSidebar1Icon, label: "Messages" },
  { icon: menuSidebar2Icon, label: "Explore" },
  { icon: menuSidebar3Icon, label: "Files" },
  { icon: menuSidebar4Icon, label: "Gallery" },
]
function MainMenuPopUp({ onClose, buttonRef }: { onClose: () => void; buttonRef: React.RefObject<HTMLDivElement | null> }) {
  const popupRef = useRef<HTMLDivElement>(null)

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

  return (
    <div ref={popupRef} className="absolute top-[50px] left-0 w-[307px] h-[442px] bg-white shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] rounded-[16px] p-[14px] z-50 flex flex-col font-[500] text-[14px]">
      <button className="flex items-center gap-[18px] font-medium text-slate-700 px-2 py-2 hover:bg-slate-100 rounded-lg mb-1">
        <img src={backButtonIcon} alt="Back" width={28} height={28} />
        <span>Go back to dashboard</span>
      </button>

      <button className="flex items-center bg-[#F8F8F5] hover:bg-slate-100 px-[8px] py-2 rounded-[10px] h-[40px] w-full">
        <img src={editButtonIcon} alt="Edit" width={28} height={28} />
        <span className="pl-[18px]">Rename file</span>
      </button>

      <hr className="my-[10px] border-slate-100" />

      <div className="pl-1 mb-2">
        <div className="font-semibold text-[15px] mt-1">testing2</div>
        <div className="text-xs text-slate-500 mb-2">testing2@gmail.com</div>
      </div>

      <div className="flex flex-col p-[8px] gap-2 bg-[#F8F8F5] rounded-[8px]">
        <div className="flex flex-row items-center px-1">
          <div className="flex-1">
            <div className="text-xs text-slate-500">Credits</div>
            <div className="font-semibold text-base">20 left</div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-xs text-slate-500">Renews in</div>
            <div className="font-semibold text-base">6h 24m</div>
          </div>
        </div>

        <div className="px-1 pb-0">
          <div className="w-full h-2 bg-slate-200 rounded-full relative">
            <div
              className="h-2 bg-emerald-400 rounded-full transition-all"
              style={{ width: '20%' }}
              ></div>
          </div>
          <div className="flex justify-between text-[11px] mt-1 font-medium text-slate-500">
            <div>
              5 of 25 used today
            </div>
            <div className="text-emerald-500 font-semibold">+25 tomorrow</div>
          </div>
        </div>
      </div>

      <hr className="my-[6px] border-slate-100" />

      <div className="flex flex-col gap-1">
        <button className="flex items-center gap-3 px-1 py-2 hover:bg-slate-100 rounded-lg w-full text-sm font-medium">
          <span>
            <img src={giftIcon} alt="Gift" width={28} height={28} />
          </span>
          Win free credits
        </button>

        <button className="flex items-center gap-3 px-1 py-2 hover:bg-slate-100 rounded-lg w-full text-sm font-medium">
          <span>
            <img src={themeIcon} alt="Theme" width={28} height={28} />
          </span>
          Theme Style
        </button>
      </div>

      <hr className="my-[6px] border-slate-100" />
      
      <div className="flex flex-col gap-1">
        <button className="flex items-center gap-3 px-1 py-2 hover:bg-slate-100 rounded-lg w-full text-sm font-medium">
          <span>
            <img src={logoutIcon} alt="Logout" width={28} height={28} />
          </span>
          Log Out
        </button>
      </div>
    </div>
  )
}

export function Sidebar() {
  const [isMainMenuModalOpen, setIsMainMenuModalOpen] = useState(false)
  const buttonRef = useRef<HTMLDivElement>(null)

  const handleToggleMenu = () => {
    setIsMainMenuModalOpen((prev) => !prev)
  }

  return (
    <aside className="flex flex-col items-center py-[10px] px-4 w-20 shrink-0">
      <div className="mb-10 relative">
        {isMainMenuModalOpen && <MainMenuPopUp onClose={() => setIsMainMenuModalOpen(false)} buttonRef={buttonRef} />}
        <div ref={buttonRef} className="size-11 flex items-center justify-center">
          <img
            src={containerIcon}
            alt="Logo"
            width={44}
            height={44}
            className="w-full h-full cursor-pointer"
            onClick={handleToggleMenu}
          />
        </div>
      </div>

      <nav className="flex flex-col gap-[8px] flex-1">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            size="icon"
            className="size-11 rounded-2xl hover:bg-slate-200 transition-colors p-0"
            
          >
            <img
              src={item.icon}
              alt={item.label}
              width={44}
              height={44}
              className="w-full h-full"
            />
            <span className="sr-only">{item.label}</span>
          </Button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-4 items-center">
        <Button variant="ghost" size="icon" className="size-11 p-0 hover:bg-slate-200">
          <img
            src={menuSidebar5Icon}
            alt="Star"
            width={44}
            height={44}
            className="w-full h-full"
          />
        </Button>
        <Avatar className="size-10 border-2 border-white shadow-sm ring-1 ring-slate-200">
          <AvatarImage src={ellipseIcon} />
          <AvatarFallback>DC</AvatarFallback>
        </Avatar>
      </div>
    </aside>
  )
}
