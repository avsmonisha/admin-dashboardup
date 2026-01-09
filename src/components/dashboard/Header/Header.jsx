import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/dashboard/Header/ToggleSwitch";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";

import profileImg from "@/assets/profile.png";     // dark mode
import wProfileImg from "@/assets/wprofile.png";   // light mode

export function Topbar() {
  return (
    <header
      className="
        flex items-center justify-between
        h-[86px] px-6
        bg-background
        border-b border-border
      "
    >
      {/* 🔍 Search Box */}
      <div className="relative w-[352.62px] h-[53.38px]">
        <Search
          className="absolute left-[18px] top-[9px] h-[37px] w-[18px] text-muted-foreground"
        />

        <Input
          type="search"
          placeholder="Search projects, tasks, documents..."
          className="
            w-full h-full  
            pl-[42px] pr-4
            rounded-[5px]
            bg-secondary
            border border-input
            text-[13px] font-light text-muted-foreground
            placeholder:text-muted-foreground
            focus:border-primary focus:ring-0
            font-poppins
          "
        />
      </div>

      {/* 👉 Right Section */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <div className="mr-[-30px]">
          <ThemeToggle />
        </div>

        {/* 🔔 Notification */}
        <div className="relative flex h-[45px] w-[45px] left-[15px] items-center justify-center cursor-pointer">
          <Bell className="h-5 w-5 text-foreground" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#EF4444]" />
        </div>

        {/* 👤 Profile */}
        <Avatar className="relative cursor-pointer left-[5px] bg-transparent">
          {/* DARK MODE */}
          <img
            src={profileImg}
            alt="Profile"
            className="hidden dark:block h-[45px] w-[45px] object-cover rounded-full"
          />

          {/* LIGHT MODE – Figma ellipse */}
          <div className="block dark:hidden flex items-center justify-center h-[35px] w-[22.34px] rounded-full bg-[#E2E8F0]">
            <img
              src={wProfileImg}
              alt="Profile"
              className="h-[20px] w-[20px] object-cover rounded-full"
            />
          </div>
        </Avatar>
      </div>
    </header>
  );
}
