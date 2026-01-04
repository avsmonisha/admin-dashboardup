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
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "relative flex h-screen flex-col border-r",
        collapsed ? "w-16" : "w-64",
        "bg-sidebar border-sidebar-border", // theme-aware colors
        className
      )}
    >
      {/* Logo Section */}
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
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
            <span className="font-semibold text-sidebar-foreground tracking-wide">
              NEXUS
            </span>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              to={item.path}
              key={item.label}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground"
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
