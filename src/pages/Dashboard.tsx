import React from 'react';
import { Users, FileText, Activity, TrendingUp } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import GrowthChart from '../components/dashboard/GrowthChart';
import RecentActivity from '../components/dashboard/RecentActivity';
import { mockUsers, mockPosts } from '../data/mockData';

const Dashboard: React.FC = () => {
    // In a real app, these ID's and calculations would come from the context/storage
    // utilizing the mockData for now.
    const totalUsers = mockUsers.length;
    const activeUsers = mockUsers.filter(u => u.status === 'Active').length;
    const totalPosts = mockPosts.length;

    const stats = [
        {
            title: 'Total Users',
            value: totalUsers,
            icon: Users,
            trend: { value: 12, isPositive: true },
            color: 'bg-blue-500' // Using tailwind colors for dynamic class construction
        },
        {
            title: 'Total Posts',
            value: totalPosts,
            icon: FileText,
            trend: { value: 8, isPositive: true },
            color: 'bg-green-500'
        },
        {
            title: 'Active Users',
            value: activeUsers,
            icon: Activity,
            trend: { value: 2, isPositive: false },
            color: 'bg-purple-500'
        },
        {
            title: 'Monthly Growth',
            value: '24%',
            icon: TrendingUp,
            trend: { value: 4, isPositive: true },
            color: 'bg-orange-500'
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard Overview</h1>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    Last updated: {new Date().toLocaleDateString()}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <StatsCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                        color={stat.color}
                    />
                ))}
            </div>

            {/* Charts & Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <GrowthChart />
                </div>
                <div>
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
