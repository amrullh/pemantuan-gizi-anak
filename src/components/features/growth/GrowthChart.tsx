'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

interface GrowthChartProps {
    data: Array<{
        date: string
        weight: number
        height: number
    }>
}

export default function GrowthChart({ data }: GrowthChartProps) {
    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis
                        dataKey="date"
                        stroke="#6B7280"
                        fontSize={12}
                    />
                    <YAxis
                        stroke="#6B7280"
                        fontSize={12}
                    />
                    <Tooltip
                        contentStyle={{
                            borderRadius: '12px',
                            border: '1px solid #E5E7EB',
                            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                        }}
                    />
                    <Area
                        type="monotone"
                        dataKey="weight"
                        stroke="#FF6B8B"
                        fill="url(#colorWeight)"
                        strokeWidth={2}
                        fillOpacity={0.1}
                    />
                    <Area
                        type="monotone"
                        dataKey="height"
                        stroke="#7EC8E3"
                        fill="url(#colorHeight)"
                        strokeWidth={2}
                        fillOpacity={0.1}
                    />
                    <defs>
                        <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF6B8B" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#FF6B8B" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorHeight" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7EC8E3" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#7EC8E3" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}