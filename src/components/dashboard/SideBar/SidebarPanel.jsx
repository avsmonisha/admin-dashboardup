import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Folder,
  CheckSquare,
  MessageSquare,
  Calendar,
  FileText,
  AlertTriangle,
  Megaphone,
  Clock,
  CloudRain,
  BarChart2,
  Link,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Menu items
const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Folder, label: "Projects", path: "/projects" },
  { icon: CheckSquare, label: "Tasks", path: "/tasks" },
  { icon: MessageSquare, label: "Chat", path: "/chat" },
  { icon: Calendar, label: "Meetings", path: "/meetings" },
  { icon: FileText, label: "Documents", path: "/documents" },
  { icon: AlertTriangle, label: "Competitors", path: "/competitors" },
  { icon: Megaphone, label: "Notice", path: "/notice" },
  { icon: Clock, label: "Attendance", path: "/attendance" },
  { icon: CloudRain, label: "Leave", path: "/leave" },
  { icon: BarChart2, label: "Performance", path: "/performance" },
  { icon: Link, label: "Integrations", path: "/integrations" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function Sidebar({ className }) {
  const location = useLocation();
  const [collapsed] = useState(false);

  return (
    <aside
      className={cn(
        "min-h-screen flex flex-col w-[293px]",
        "bg-white dark:bg-[#0F172A]",
        "shadow-[0px_4px_4px_0px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      {/* LOGO */}
      <div className="h-16 flex items-center px-6">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: "#2563EB",
              boxShadow: "0px 2px 4px 0px #3B82F6",
            }}
          >
            <span className="text-white font-bold text-lg">N</span>
          </div>

          {!collapsed && (
            <span className="font-semibold tracking-wide text-[#0F172A] dark:text-white">
              NEXUS
            </span>
          )}
        </div>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-5 py-6 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={cn(
  "flex items-center gap-3 px-4 py-3 rounded-lg",
  "text-[#475569] dark:text-[#CBD5E1]",
  "hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B]",
  isActive &&
    "bg-[#F1F5F9] text-[#0F172A] dark:bg-[#1E293B] dark:text-white"
)}

            >
              <Icon className="w-5 h-5" />
              {!collapsed && (
                <span className="text-sm font-medium">
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
