import React, { useState, useEffect } from 'react';
import {
    UsersIcon,
    HeartIcon,
    CalendarIcon,
    GlobeAltIcon,
    ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';

interface StatItem {
    icon: React.ReactElement;
    value: string;
    label: string;
    color: string;
    description: string;
}

const StatsCounter: React.FC = () => {
    const [stats, setStats] = useState({
        members: 0,
        livesChanged: 0,
        weeklyAttendees: 0,
        countries: 0,
    });

    const targetStats = {
        members: 1250,
        livesChanged: 543,
        weeklyAttendees: 850,
        countries: 15,
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                members: Math.min(prev.members + 25, targetStats.members),
                livesChanged: Math.min(prev.livesChanged + 15, targetStats.livesChanged),
                weeklyAttendees: Math.min(prev.weeklyAttendees + 20, targetStats.weeklyAttendees),
                countries: Math.min(prev.countries + 1, targetStats.countries),
            }));
        }, 50);

        return () => clearInterval(interval);
    }, []);

    const statItems: StatItem[] = [
        {
            icon: <UsersIcon className="h-8 w-8" />,
            value: stats.members.toLocaleString(),
            label: 'Active Members',
            color: 'text-blue-600 bg-blue-100',
            description: '+12% from last month'
        },
        {
            icon: <HeartIcon className="h-8 w-8" />,
            value: stats.livesChanged.toLocaleString(),
            label: 'Lives Changed',
            color: 'text-red-600 bg-red-100',
            description: 'Through outreach programs'
        },
        {
            icon: <CalendarIcon className="h-8 w-8" />,
            value: stats.weeklyAttendees.toLocaleString(),
            label: 'Weekly Attendees',
            color: 'text-green-600 bg-green-100',
            description: 'Across all services'
        },
        {
            icon: <GlobeAltIcon className="h-8 w-8" />,
            value: stats.countries.toString(),
            label: 'Countries Reached',
            color: 'text-purple-600 bg-purple-100',
            description: 'Via online streaming'
        },
    ];

    return (
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold">Our Impact in Numbers</h2>
                    <p className="text-gray-300 mt-2">Real-time statistics showing our growth and reach</p>
                </div>
                <ArrowTrendingUpIcon className="h-10 w-10 text-blue-400" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statItems.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:scale-105"
                    >
                        <div className="flex items-center justify-between">
                            <div className={`p-3 rounded-full ${stat.color.replace('text-', 'bg-').replace('600', '100')}`}>
                                <div className={stat.color}>
                                    {stat.icon}
                                </div>
                            </div>
                            <span className="text-2xl font-bold">{stat.value}</span>
                        </div>

                        <h3 className="font-semibold text-lg mt-4">{stat.label}</h3>
                        <p className="text-gray-400 text-sm mt-2">{stat.description}</p>

                        <div className="mt-4">
                            <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${stat.color.split(' ')[0]} transition-all duration-1000`}
                                    style={{
                                        width: `${(parseInt(stat.value.replace(/,/g, '')) /
                                            (index === 3 ? 20 :
                                                index === 0 ? 1500 :
                                                    index === 1 ? 600 :
                                                        900)) * 100}%`
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 p-4 bg-gray-800 bg-opacity-30 rounded-xl">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="h-3 w-3 rounded-full bg-green-500 mr-2 animate-pulse" />
                        <span className="text-gray-300">Live Updates</span>
                    </div>
                    <div className="text-sm text-gray-400">
                        Updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                </div>
            </div>

            <div className="mt-8 text-center">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-300 transform hover:scale-105">
                    Join Our Community
                </button>
                <p className="text-gray-400 text-sm mt-4">
                    Be part of something bigger. Your journey starts here.
                </p>
            </div>
        </div>
    );
};

export default StatsCounter;