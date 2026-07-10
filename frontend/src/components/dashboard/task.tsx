import { UpcomingTaskData } from "@/types"
import { Field } from "../ui/field";
import { Checkbox } from "../ui/checkbox";
import { cn } from "@/lib/utils";
import { CalendarDays } from "lucide-react";

type TaskProps = {
  task: UpcomingTaskData;
}


const Task = ({ task }: TaskProps) => {
  const { title, completed, priority, due } = task

  const badgeColors = {
    high: "bg-red-500/15 text-red-400",
    medium: "bg-amber-500/15 text-amber-400",
    low: "bg-sky-500/15 text-sky-400",
  } as const;

  const badgeColor = badgeColors[priority];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 rounded-lg border-b border-border/20 px-3 py-3 transition-all duration-200 hover:bg-secondary/30 md:grid-cols-[minmax(0,1.2fr)_90px_90px] md:items-center md:gap-6">
      <Field orientation="horizontal" className="min-w-0">
        <Checkbox id="terms-checkbox" name="terms-checkbox" checked={completed}     className="shrink-0"/>
        <h3 className="truncate text-sm font-medium">{title}</h3>
      </Field>

      <div className={cn("rounded-md text-xs font-medium px-2.5 py-1 text-center capitalize justify-self-start md:justify-self-center", badgeColor)}>
        {priority}
      </div>

      <div
        className=" col-span-2 flex items-center gap-1 text-xs   text-muted-foreground md:col-span-1 md:justify-self-end md:text-sm ">
        <CalendarDays className="size-3" />
        {due}
      </div>
    </div>
  )
}

export default Task
// onchange function
