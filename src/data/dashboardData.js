import { FileText, MessageSquare, CheckSquare, Clock } from "lucide-react";

export const statsData = [
  {
    title: "Active Projects",
    value: "08",
    subtitle: "2 due this week",
    icon: FileText,
    iconBgColor: "bg-primary/10",
    iconColor: "text-primary",
    subtitleColor: "text-primary",
  },
  {
    title: "Unread Messages",
    value: "12",
    subtitle: "4 chats pending",
    icon: MessageSquare,
    iconBgColor: "bg-info/10",
    iconColor: "text-info",
    subtitleColor: "text-info",
  },
  {
    title: "Tasks Due Today",
    value: "12",
    subtitle: "3 High Priority",
    icon: CheckSquare,
    iconBgColor: "bg-success/10",
    iconColor: "text-success",
    subtitleColor: "text-danger",
  },
  {
    title: "Pending Requests",
    value: "06",
    subtitle: "Requires approval",
    icon: Clock,
    iconBgColor: "bg-warning/10",
    iconColor: "text-warning",
    subtitleColor: "text-danger",
  },
];

export const projectStatusData = [
  { name: "Completed", value: 65, color: "#22c55e" },
  { name: "In Progress", value: 40, color: "#3b82f6" },
  { name: "On Hold", value: 75, color: "#f59e0b" },
  { name: "Delayed", value: 55, color: "#ef4444" },
];

export const productivityData = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 35 },
  { day: "Wed", value: 50 },
  { day: "Thu", value: 45 },
  { day: "Fri", value: 60 },
  { day: "Sat", value: 75 },
  { day: "Sun", value: 70 },
];

export const menuItems = [
  { icon: "LayoutDashboard", label: "Dashboard", path: "/" },
  { icon: "FolderKanban", label: "Projects", path: "/projects" },
  { icon: "CheckSquare", label: "Tasks", path: "/tasks" },
  { icon: "MessageSquare", label: "Chat", path: "/chat" },
  { icon: "Calendar", label: "Meetings", path: "/meetings" },
  { icon: "FileText", label: "Documents", path: "/documents" },
  { icon: "AlertCircle", label: "Complaints", path: "/complaints" },
  { icon: "Bell", label: "Notice", path: "/notice" },
  { icon: "Clock", label: "Attendance", path: "/attendance" },
  { icon: "LogOut", label: "Leave", path: "/leave" },
  { icon: "BarChart3", label: "Performance", path: "/performance" },
  { icon: "Link", label: "Integrations", path: "/integrations" },
  { icon: "Settings", label: "Settings", path: "/settings" },
];