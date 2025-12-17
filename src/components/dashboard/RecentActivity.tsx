import React from 'react';
import { User, FileText, Settings } from 'lucide-react';

const activities = [
    {
        id: 1,
        user: 'Alice Johnson',
        action: 'created a new post',
        target: 'Top 10 React Tips',
        time: '2 hours ago',
        icon: FileText,
        type: 'post'
    },
    {
        id: 2,
        user: 'Bob Wilson',
        action: 'registered as a new user',
        target: '',
        time: '4 hours ago',
        icon: User,
        type: 'user'
    },
    {
        id: 3,
        user: 'Admin User',
        action: 'updated settings',
        target: 'Privacy Policy',
        time: '1 day ago',
        icon: Settings,
        type: 'settings'
    },
    {
        id: 4,
        user: 'Jane Doe',
        action: 'commented on',
        target: 'The Future of AI',
        time: '2 days ago',
        icon: FileText,
        type: 'post'
    }
];

const RecentActivity: React.FC = () => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
            <div className="space-y-6">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4">
                        <div className={`p-2 rounded-full mt-1 
              ${activity.type === 'post' ? 'bg-blue-100 text-blue-600' : ''}
              ${activity.type === 'user' ? 'bg-green-100 text-green-600' : ''}
              ${activity.type === 'settings' ? 'bg-orange-100 text-orange-600' : ''}
            `}>
                            <activity.icon size={16} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-900 dark:text-white">
                                <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-medium text-gray-700 dark:text-gray-300">{activity.target}</span>
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentActivity;
