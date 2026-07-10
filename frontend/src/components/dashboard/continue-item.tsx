import { iconMap } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { ContinueData } from "@/types"
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

type ContinueItemProps = {
    data: ContinueData;
}
const ContinueItem = ({ data }: ContinueItemProps) => {
    const { type, title, subtitle } = data
    const badgeColors = {
        note: "bg-violet-500/15 text-violet-400",
        snippet: "bg-emerald-500/15 text-emerald-400",
        chat: "bg-sky-500/15 text-sky-400",
        project: "bg-amber-500/15 text-amber-400",
    } as const;

    const badgeColor = badgeColors[type];
    const Icon = iconMap[type];

    return (
        <div className="flex flex-col gap-4 rounded-lg border-b border-border/20 px-3 py-3 transition-all duration-200 hover:bg-secondary/30 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-3">                <div className={cn("icon p-2 rounded-lg flex items-center", badgeColor)}>
                <Icon className="size-5" />
            </div>
                <div className="">
                    <h3 className="truncate text-sm font-medium">
                        {title}
                    </h3>
                    <p className="truncate text-xs text-muted-foreground md:text-sm">{subtitle}</p>
                </div>
            </div>

            <Button variant="outline" className="w-full justify-center rounded-md md:w-auto">
                <span>Continue</span>
                <ArrowRight className="size-4" />
            </Button>
        </div>
    )
}

export default ContinueItem
