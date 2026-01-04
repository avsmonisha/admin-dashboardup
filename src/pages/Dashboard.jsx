import { Clock } from "lucide-react"; 
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { StatCard } from "@/components/StatCard";
import {
  ProjectStatusChart,
  TeamProductivityChart,
} from "@/components/ChartCard";
import { Button } from "@/components/ui/button";
import { statsData } from "@/data/dashboardData";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <Topbar />

        <main className="flex-1 overflow-auto px-6 pt-6">
          {/* Header Section */}
          <div className="flex items-start justify-between">
            <div>
              {/* Dashboard Overview */}
              <h1
                className="
                  font-poppins
                  text-[28px]
                  font-bold
                  leading-[100%]
                  text-foreground
                  mb-[18px]
                "
              >
                Dashboard Overview
              </h1>

              {/* Subtitle */}
              <p
                className="
                  font-poppins
                  text-[18.5px]
                  font-semibold
                  leading-[100%]
                  text-[#94A3B8]
                "
              >
                Welcome back, here’s what’s happening today.
              </p>
            </div>

            {/* Last Updated */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Last updated: Just now</span>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Clock className="h-4 w-4" /> 
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statsData.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </div>

          {/* Charts */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <ProjectStatusChart />
            <TeamProductivityChart />
          </div>
        </main>
      </div>
    </div>
  );
}

