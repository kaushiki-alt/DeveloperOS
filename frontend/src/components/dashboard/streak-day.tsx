import { cn } from "@/lib/utils";
import { Checkbox } from "../ui/checkbox";
import { Check } from "lucide-react";

type StreakDayProps = {
    day: string;
    completed: boolean;
};
const StreakDay = ({ day, completed }: StreakDayProps) => {
    return (
        <div className="flex min-w-8 flex-col items-center gap-2">
<span className="text-[11px] font-medium md:text-xs">
                    {day}
            </span>

<div
  className={cn(
    "flex size-5 items-center justify-center rounded-full transition-colors md:size-6",
                    completed
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                )}
            >
                {completed && <Check className="size-3 md:size-4" />}
            </div>        
            </div>
    )
}

export default StreakDay
