import { ActivityData } from '@/types'
import ActivityItems from './activity-items'
import CardHeader from '../ui/card-header';
import CardUtilityButton from '../ui/card-button';
import EmptyState from './empty-state';
import { NotebookPen } from 'lucide-react';

type RecentActivityProps = {
    cls?: string;
    data: ActivityData[]
}

const RecentActivity = ({ data, cls }: RecentActivityProps) => {
    return (
        <div className={`${cls} rounded-lg p-3 px-4 border border-border bg-card`}>
            <div className="header flex justify-between py-2 border-b-2 border-b-border/30">
                <CardHeader heading='recent activity' />
                <CardUtilityButton text='view all' />
            </div>
            <div className="mt-2 max-h-56 overflow-y-auto hide-scrollbar">

                {data.length === 0 ? <EmptyState
                    icon={NotebookPen}
                    type="note"
                    title="Start capturing your work"
                    description="Recently viewed notes, snippets and AI chats will appear here."
                /> : data.map((item) => {
                    return (
                        <ActivityItems key={item.id} data={item} />
                    )
                })}
            </div>
        </div>
    )
}

export default RecentActivity

// add function to the button
// add chevronLeft to the recentactvity item to redirect to respective link and accordingly change the hover states

