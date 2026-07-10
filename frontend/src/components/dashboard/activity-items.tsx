import { iconMap } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { ActivityData } from "@/types"

type ActivityItemsProps = {
    data: ActivityData
}

const ActivityItems = ({ data }: ActivityItemsProps) => {
    const { type, title, action, time } = data
    const badgeColors = {
        note: "bg-violet-500/15 text-violet-400",
        snippet: "bg-emerald-500/15 text-emerald-400",
        chat: "bg-sky-500/15 text-sky-400",
        project: "bg-amber-500/15 text-amber-400",
    } as const;

    const badgeColor = badgeColors[type];
    const Icon = iconMap[data.type];
    return (
        <div className=" grid grid-cols-[1fr_auto] md:grid-cols-[1.2fr_1fr_120px] items-center gap-3 md:gap-6 py-3 px-3 border-b border-border/20 rounded-lg transition-all duration-200 hover:bg-secondary/30">
            <div className="flex items-center gap-3 min-w-0">
                <div className={cn("icon p-2 rounded-lg flex items-center", badgeColor)}>
                    <Icon className="size-5" />
                </div>
                <h3 className="truncate text-sm font-medium">
                    {title}
                </h3>
            </div>
            <div className={cn("rounded-md text-xs font-medium px-2.5 py-1 text-center capitalize justify-self-start md:justify-self-center", badgeColor)}>
                {type}
            </div>

            <div className=" col-span-2 mt-2 text-xs text-muted-foreground md:col-span-1 md:mt-0 md:text-right md:text-sm ">
                {time}
            </div>
        </div>
    )
}

export default ActivityItems
