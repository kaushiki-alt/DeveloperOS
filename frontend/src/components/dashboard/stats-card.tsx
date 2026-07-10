
import { DashboardStat } from '@/types'

type StatsCardProps = {
    data: DashboardStat;
}

const StatsCard = ({ data }: StatsCardProps) => {
    const Icon = data.icon;
    const { title, count } = data;
    const { bg, icon } = data.accent
    const { value, label } = data.change

    const statsHelperText = {
        Notes: "Create your first note",
        Snippets: "Save reusable code",
        "AI Chats": "Start your first AI chat",
        Bookmarks: "Save useful resources",
    } as const;

    const helperText =
        statsHelperText[title as keyof typeof statsHelperText];

    const isZero = count === 0;

    return (
        <div className='flex gap-3 md:gap-4 rounded-lg p-2 py-3 border border-border bg-card items-center hover:-translate-y-1 hover:bg-secondary/30 transition-all hover:cursor-pointer'>
            <div className={`icon p-2.5 rounded-md flex items-center ${bg ? bg : 'bg-muted-foreground'}`}>
                <Icon className={`${icon ? icon : 'bg-muted-foreground'} size-5`} />
            </div>
            <div className="desc flex flex-col">
                <h3 className="title text-muted-foreground text-xs font-normal">
                    {title}
                </h3>
                <h2 className="count text-3xl text-foreground font-bold">
                    {count}
                </h2>
                {
                    isZero ? (
                        <p className="mt-1 text-xs text-muted-foreground">
                            {helperText}
                        </p>
                    ) : (
                        <p className="mt-1 text-xs">
                            <span className="text-emerald-500">
                                {value}%{" "}
                            </span>

                            <span className="text-muted-foreground">
                                {label}
                            </span>
                        </p>
                    )
}            </div>

        </div>
    )
}

export default StatsCard
// change color of value of analysis acc to increase and decrease