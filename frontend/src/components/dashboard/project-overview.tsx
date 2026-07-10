import { ProjectOverviewData } from "@/types";
import CardUtilityButton from "../ui/card-button";
import CardHeader from "../ui/card-header";
import ProjectItem from "./project-item";
import EmptyState from "./empty-state";
import { FolderPlus } from "lucide-react";

type ProjectOverviewProps = {
  cls?: string;
  data: ProjectOverviewData[]
}

function ProjectOverview({ data, cls }: ProjectOverviewProps) {
  return (
    <div className={`${cls} rounded-lg p-3 px-4 border border-border bg-card`}>
      <div className="header flex justify-between py-2 border-b-2 border-b-border/30">
        <CardHeader heading='project overview' />
        <CardUtilityButton text='view all' />
      </div>
      <div className="mt-2 max-h-56 overflow-y-auto hide-scrollbar">
        {data.length === 0 ? <EmptyState
          icon={FolderPlus}
          type="project"
          title="No projects yet"
          description="Create your first project."
        /> : data.map((item) => {
          return (
            <ProjectItem key={item.id} data={item} />
          )
        })}
      </div>
    </div>
  )
}

export default ProjectOverview
