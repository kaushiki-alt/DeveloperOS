import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { Button } from "../ui/button";

export const typeTheme = {
    note: {
        icon: "bg-violet-500/10 text-violet-400",
    },
    snippet: {
        icon: "bg-sky-500/10 text-sky-400",
    },
    chat: {
        icon: "bg-emerald-500/10 text-emerald-400",
    },
    project: {
        icon: "bg-amber-500/10 text-amber-400",
    },
    task: {
        icon: "bg-emerald-500/10 text-emerald-400",
    },
    streak: {
        icon: "bg-orange-500/10 text-orange-400",
    },
    primary: {
        icon: "bg-primary/10 text-primary",
    },
} as const;

export type ThemeType = keyof typeof typeTheme;


type EmptyStateProps = {
    icon: LucideIcon;
    type: ThemeType;
    title: string;
    description: string;
    actionText?: string;
    onAction?: () => void;
    compact?: boolean;
};

const EmptyState = ({
    icon,
    type,
    title,
    description,
    actionText,
    onAction
}: EmptyStateProps) => {
    const Icon = icon;

    return (
        <div className="flex flex-col items-center justify-center py-8 text-center">
            <div
                className={cn(
                    "mb-4 rounded-xl p-4",
                    typeTheme[type].icon
                )}
            >
                <Icon className="size-8" />
            </div>

            <h3 className="font-semibold">{title}</h3>

            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                {description}
            </p>

            {actionText &&                 
            <Button className="rounded-md flex-1 w-full md:w-auto py-2 md:px-3 md:py-5 text-md font-medium shadow-lg shadow-primary/10 md:flex-none mt-2" onClick={onAction}>
                    {actionText}
                </Button>
}
        </div>
    );
};

export default EmptyState;