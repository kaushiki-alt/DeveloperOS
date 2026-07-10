import QuickActions from './quick-actions';
import { quickActions } from '@/lib/dashboard';

const DashboardHeader = () => {
    const now = new Date()
    const hour = now.getHours()
    console.log(hour);

    let phase = "Morning"
    if (hour >= 0 && hour < 12) {
        phase = "Morning"
    } else if (hour >= 12 && hour < 17) {
        phase = "Afternoon"
    } else {
        phase = "Evening"
    }

    return (
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <div className="greeting">
                <h2 className="text-foreground text-xl md:text-xl lg:text-2xl font-semibold tracking-wide">
                    Good {phase}, User!
                </h2>
                <p className="text-sm md:text-md text-muted-foreground font-normal">
                    Here's what's happening with your workspace today.
                </p>
            </div>

            <QuickActions actions={quickActions} />
        </div>
    )
}

export default DashboardHeader

// replace user to userName