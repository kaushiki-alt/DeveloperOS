import { UpcomingTaskData } from "@/types"
import CardHeader from "../ui/card-header";
import CardUtilityButton from "../ui/card-button";
import Task from "./task";
import EmptyState from "./empty-state";
import { CheckSquare } from "lucide-react";

type UpcomingTaskProps = {
  tasks: UpcomingTaskData[];
  cls?: string;
}

const UpcomingTask = ({ tasks, cls }: UpcomingTaskProps) => {
  return (
    <div className={`${cls} rounded-lg p-3 px-4 border border-border bg-card`}>
      <div className="header flex justify-between py-2 border-b-2 border-b-border/30">
        <CardHeader heading='upcoming tasks' />
        <CardUtilityButton text='view all' />
      </div>
      <div className="mt-2 max-h-56 overflow-y-auto hide-scrollbar">
        {tasks.length === 0 ? <EmptyState
          icon={CheckSquare}
          type="task"
          title="You're all caught up!"
          description="No upcoming tasks."
        /> : tasks.map((task) => {
          return (
            <Task key={task.id} task={task} />
          )
        })}
      </div>
    </div>
  )
}

export default UpcomingTask
