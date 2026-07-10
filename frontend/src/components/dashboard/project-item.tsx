import { ProjectOverviewData } from "@/types";
import {
  Progress,
  ProgressValue,
} from "@/components/ui/progress"
import { cn } from "@/lib/utils";


const projectStatusColor = {
  active: "bg-emerald-500 ",
  inactive: "bg-zinc-500",
} as const;

type ProjectItemProps = {
  data: ProjectOverviewData;
}
const ProjectItem = ({ data }: ProjectItemProps) => {
  const { title, completedTasks, totalTasks, updatedAt, status } = data
  const progress = Math.round((completedTasks / totalTasks) * 100)

  const badgeColor = projectStatusColor[status];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 rounded-lg border-b border-border/20 px-3 py-3 transition-all duration-200 hover:bg-secondary/30 md:grid-cols-3 md:items-center md:gap-6">
      <div className="flex min-w-0 items-center gap-2">
        <div className={cn("badge size-2 rounded-lg shadow-xs", badgeColor)} />
        <h3 className="not-lg:truncate text-sm font-medium">
          {title}
        </h3>
      </div>
      <div className="col-span-2 w-full md:col-span-1">
        <Progress
          value={progress}
          className="w-full"
          indicatorClassName={badgeColor}
        >
          <ProgressValue className="ml-0 text-xs md:text-sm" />
        </Progress>

        <p className="task my-2 text-xs text-muted-foreground">
          {completedTasks} / {totalTasks} Tasks
        </p>
      </div>

      <div className=" col-span-2 text-xs text-muted-foreground md:col-span-1 md:justify-self-end md:border-l md:border-border/20 md:pl-4 ">
        Updated {updatedAt}
      </div>
    </div>
  )
}

export default ProjectItem
