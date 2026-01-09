import {
  FileText,
  MessageSquare,
  CheckSquare,
  Clock,
  Folder,
  Calendar,
  AlertTriangle,
  Megaphone,
  CloudRain,
  BarChart2,
  Link,
  Settings,
  LayoutDashboard,
} from "lucide-react";

/**
 * === DASHBOARD STAT CARDS (FIGMA MATCHED) ===
 */
export const statsData = [
{
  title: "Active Projects",
  value: "08",
  subtitle: "2 due this week",
  icon: FileText,
  iconBgColor: "bg-[#3b82f6]/10",
  iconColor: "text-[#3b82f6]/",
  subtitleColor: "text-[#776FEB]",

  // Alignment / spacing
  valueSize: "text-[24px]",
  subtitleSize: "text-[15px]",
  valueTop: "mt-[24px]",
  subtitleTop: "mt-[18px]",
},
  {
    title: "Unread Messages",
    value: "12",
    subtitle: "4 chats pending",
    icon: MessageSquare,
    iconBgColor: "bg-[#059669]/15",
    iconColor: "text-[#059669]",
    subtitleColor: "text-[#059669]",
  },
  {
    title: "Tasks Due Today",
    value: "12",
    subtitle: "3 High Priority",
    icon: CheckSquare,
    iconBgColor: "bg-[#EA5B14]/15",
    iconColor: "text-[#EA5B14]",
    subtitleColor: "text-[#EA5B14]",
  },
  {
    title: "Pending Requests",
    value: "06",
    subtitle: "Requires approval",
    icon: Clock,
    iconBgColor: "bg-[#A133ED]/15",
    iconColor: "text-[#A133ED]",
    subtitleColor: "text-[#A133ED]",
  },
];

/**
 * === PROJECT STATUS ===
 */
export const projectStatusData = [
  { name: "Completed", value: 65, color: "#3B82F6" },
  { name: "In Progress", value: 40, color: "#10B981" },
  { name: "On Hold", value: 75, color: "#FACC15" },
  { name: "Delayed", value: 55, color: "#EF4444" },
];

/**
 * === PRODUCTIVITY ===
 */
export const productivityData = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 35 },
  { day: "Wed", value: 50 },
  { day: "Thu", value: 45 },
  { day: "Fri", value: 60 },
  { day: "Sat", value: 75 },
  { day: "Sun", value: 70 },
];

/**
 * === SIDEBAR MENU ===
 */
export const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Folder, label: "Projects", path: "/projects" },
  { icon: CheckSquare, label: "Tasks", path: "/tasks" },
  { icon: MessageSquare, label: "Chat", path: "/chat" },
  { icon: Calendar, label: "Meetings", path: "/meetings" },
  { icon: FileText, label: "Documents", path: "/documents" },
  { icon: AlertTriangle, label: "Complaints", path: "/complaints" },
  { icon: Megaphone, label: "Notice", path: "/notice" },
  { icon: Clock, label: "Attendance", path: "/attendance" },
  { icon: CloudRain, label: "Leave", path: "/leave" },
  { icon: BarChart2, label: "Performance", path: "/performance" },
  { icon: Link, label: "Integrations", path: "/integrations" },
  { icon: Settings, label: "Settings", path: "/settings" },
];
