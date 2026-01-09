import { Clock } from "lucide-react"; 
import { Sidebar } from "@/components/dashboard/SideBar/SidebarPanel";
import { Topbar } from "@/components/dashboard/Header/Header";
import { StatCard } from "@/components/dashboard/Main/SubMain/Left/StatsCard";
import {
  ProjectStatusChart,
  TeamProductivityChart,
} from "@/components/ChartCard";
import { Button } from "@/components/ui/button";
import { statsData } from "@/data/dashboardData";
import { useTheme } from "@/components/ThemeProvider";

export default function Dashboard() {
  const { theme } = useTheme(); // get current theme

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <Topbar />

        <main className="flex-1 overflow-auto px-6 pt-6">
          {/* Header Section */}
         <div className="mb-6 pl-8">

            {/* Title */}
            <h1
              className="
                font-poppins
                text-[28px]
                font-bold
                leading-[28px]
                text-foreground
                mb-[14px]
              "
            >
              Dashboard Overview
            </h1>

            {/* Subtitle + Last Updated (SAME ROW) */}
            <div className="flex items-center justify-between">
              <p
                className="
                  font-poppins
                  text-[18.5px]
                  font-semibold
                  leading-[18.5px]
                  text-[#94A3B8]
                "
              >
                Welcome back, here’s what’s happening today.
              </p>

              {/* Last Updated Box */}
             <div
              className="
              flex items-center gap-2
              w-[238px] h-[42px]
              px-[14px]
              rounded-[7px]
             bg-white dark:bg-[#1E293B]
              mt-[4px]   
              mr-[36px]
              "
             >

               <span
                className="
                  font-poppins
                  font-semibold
                  text-[14px]
                  leading-[11px]
                text-[#64748B]
                 "
                >
                  Last updated: Just now
             </span>

                  <Clock className="h-[18px] w-[18px] text-[#64748B]" />
               </div>
            </div>
          </div>

      {/* Stats Cards */}
<div className="mt-6 grid gap- sm:grid-cols-2 lg:grid-cols-4 pl-8">
  {statsData.map((stat) => (
    <StatCard key={stat.title} {...stat} />
  ))}
</div>

          {/* Charts */}
          <div className="mt-8 ml-8 grid grid-cols-2 gap-6">
            <ProjectStatusChart />
            <TeamProductivityChart />
          </div>

        </main>
      </div>
    </div>
  );
}
