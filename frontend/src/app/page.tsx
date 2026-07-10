import Continue from "@/components/dashboard/continue";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import ProjectOverview from "@/components/dashboard/project-overview";
import RecentActivity from "@/components/dashboard/recent-activity";
import StatsGrid from "@/components/dashboard/stats-grid";
import Streak from "@/components/dashboard/streak";
import UpcomingTask from "@/components/dashboard/upcoming-tasks";

import { continueData, dashboardStats, projectsOverviewData, recentActivities, streakData, upcomingTasks } from "@/lib/dashboard";


export default function Home() {
  return (
    <div>
      <DashboardHeader />
      <StatsGrid cls="mt-4 md:mt-6" data={dashboardStats} />
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-3 mt-4 md:mt-6">
        <RecentActivity cls="" data={recentActivities} />
        <ProjectOverview cls="" data={projectsOverviewData} />
      </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 md:mt-6">
        <UpcomingTask tasks={upcomingTasks}/>
        <Continue data={continueData}/>
       </div>

<div className="mt-4 md:mt-6">
       <Streak data={streakData}/>
       </div>
    </div>
  );
}
