import { ContinueData } from "@/types";
import CardHeader from "../ui/card-header";
import CardUtilityButton from "../ui/card-button";
import ContinueItem from "./continue-item";
import EmptyState from "./empty-state";
import { PlayCircle } from "lucide-react";

type ContinueProps = {
  data: ContinueData[];
  cls?: string;
}

const Continue = ({ data, cls }: ContinueProps) => {
  return (
    <div className={`${cls} rounded-lg p-3 px-4 border border-border bg-card`}>
      <div className="header flex justify-between py-2 border-b-2 border-b-border/30">
        <CardHeader heading='Continue' />
        <CardUtilityButton text='view all' />
      </div>
      <div className="mt-2 max-h-56 overflow-y-auto hide-scrollbar">
        {data.length === 0 ? <EmptyState
          icon={PlayCircle}
          type="primary"
          title="Ready for your next session"
          description="Open a note, project or AI chat to continue."
        /> : data.map((item) => {
          return (
            <ContinueItem key={item.id} data={item} />
          )
        })}
      </div>
    </div>
  )
}

export default Continue
