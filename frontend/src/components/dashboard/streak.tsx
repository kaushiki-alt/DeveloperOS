import { Flame, FlameIcon, Zap } from "lucide-react";
import { StreakData } from "@/types";
import StreakDay from "./streak-day";

type StreakProps = {
    data: StreakData;
};

const Streak = ({ data }: StreakProps) => {
    const { days } = data;

    const completedDays = days.filter((day) => day.completed).length;
    const hasStreak = completedDays > 0;

    return (
        <div className="rounded-lg border border-border bg-card px-6 py-5">
            {hasStreak ? (
<div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        {/* LEFT */}
                    <div className="flex items-start gap-3">
<Zap className="mt-1 size-7 shrink-0 text-primary md:size-8" />
                        <div>
                            <h2 className="font-semibold">
                                Small consistent actions every day lead to big results
                            </h2>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Keep building.
                            </p>
                        </div>
                    </div>

                    {/* RIGHT */}
<div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
<div className="flex flex-col items-center">
                                <span className="text-xs uppercase tracking-wide text-muted-foreground">
                                Current Streak
                            </span>

<div className="mt-2 flex items-center gap-2">
                                    <FlameIcon className="size-5 text-orange-500" />
                                <span className="text-2xl font-bold">
                                    {completedDays}
                                </span>
                                <span className="text-muted-foreground">
                                    Days
                                </span>
                            </div>
                        </div>

<div className="flex justify-between gap-2 sm:gap-3">
                                {days.map((item, index) => (
                                <StreakDay
                                    key={index}
                                    day={item.day}
                                    completed={item.completed}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
<div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                        {/* LEFT */}
                    <div className="flex max-w-lg items-start gap-3">
                        <Zap className="size-8 shrink-0 text-primary" />

                        <div>
                            <h2 className="font-semibold">
                                Small consistent actions every day lead to big results
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                Every great streak starts with a single productive day.
                                Create a note, save a snippet, finish a task or chat
                                with AI to begin your journey.
                            </p>
                        </div>
                    </div>

                    {/* RIGHT */}
<div className="flex w-full max-w-xs self-center lg:w-56 lg:self-auto flex-col items-center rounded-xl border border-border bg-secondary/30 px-6 py-5">
                        <div className="rounded-xl bg-orange-500/10 p-4">
                            <Flame className="size-8 text-orange-500" />
                        </div>

                        <h3 className="mt-4 font-semibold">
                            Start your streak
                        </h3>

                        <p className="mt-2 text-center text-sm leading-5 text-muted-foreground">
                            Complete your first productive action today.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Streak;