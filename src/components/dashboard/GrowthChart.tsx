import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', users: 4000, posts: 2400 },
    { name: 'Feb', users: 3000, posts: 1398 },
    { name: 'Mar', users: 2000, posts: 9800 },
    { name: 'Apr', users: 2780, posts: 3908 },
    { name: 'May', users: 1890, posts: 4800 },
    { name: 'Jun', users: 2390, posts: 3800 },
    { name: 'Jul', users: 3490, posts: 4300 },
];

const GrowthChart: React.FC = () => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-[400px]">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">User Growth</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Monthly user registrations</p>
            </div>

            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{
                        top: 10,
                        right: 30,
                        left: 0,
                        bottom: 0,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280' }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280' }}
                    />
                    <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Area type="monotone" dataKey="users" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default GrowthChart;
