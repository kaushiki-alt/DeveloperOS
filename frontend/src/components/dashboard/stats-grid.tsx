import React from 'react'
import StatsCard from './stats-card'
import { DashboardStat } from '@/types'

type StatsGridProps = {
    cls?: string;
    data: DashboardStat[];
}

const StatsGrid = ({ cls, data }: StatsGridProps) => {
    return (
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full gap-2 ${cls}`}>
            {data.map((stats) => {
                return (
                    <StatsCard key={stats?.id} data={stats}/>
                )
            })}
        </div>
    )
}

export default StatsGrid
