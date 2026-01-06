import React, { useState } from 'react';
import {
    UsersIcon,
    ChartBarIcon,
    CalendarIcon,
    DocumentTextIcon,
    CreditCardIcon,
    EnvelopeIcon,
    CogIcon,
    BellAlertIcon
} from '@heroicons/react/24/outline';
import DashboardStats from '../components/Admin/DashboardStats';
import RecentActivities from '../components/Admin/RecentActivities';
import MemberGrowthChart from '../components/Admin/MemberGrowthChart';
import GivingAnalytics from '../components/Admin/GivingAnalytics';
import EventManagement from '../components/Admin/EventManagement';

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const tabs = [
        { id: 'overview', name: 'Overview', icon: ChartBarIcon },
        { id: 'members', name: 'Members', icon: UsersIcon },
        { id: 'events', name: 'Events', icon: CalendarIcon },
        { id: 'giving', name: 'Giving', icon: CreditCardIcon },
        { id: 'communications', name: 'Communications', icon: EnvelopeIcon },
        { id: 'content', name: 'Content', icon: DocumentTextIcon },
        { id: 'settings', name: 'Settings', icon: CogIcon },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-600 mt-2">Manage church operations and analytics</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            Generate Report
                        </button>
                        <button className="p-2 text-gray-600 hover:text-blue-600 relative">
                            <BellAlertIcon className="w-6 h-6" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                    </div>
                </div>

                {/* Dashboard Stats */}
                <DashboardStats />

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <nav className="space-y-1 bg-white rounded-xl shadow-sm p-4">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === tab.id
                                        ? 'bg-blue-50 text-blue-600'
                                        : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5 mr-3" />
                                    {tab.name}
                                </button>
                            ))}
                        </nav>

                        {/* Quick Actions */}
                        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors">
                                    Add New Member
                                </button>
                                <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors">
                                    Create Event
                                </button>
                                <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors">
                                    Send Announcement
                                </button>
                                <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 rounded-lg transition-colors">
                                    Upload Sermon
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {activeTab === 'overview' && (
                            <div className="space-y-8">
                                <div className="bg-white rounded-xl shadow-sm p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-6">Member Growth</h3>
                                    <MemberGrowthChart />
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="bg-white rounded-xl shadow-sm p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-6">Giving Analytics</h3>
                                        <GivingAnalytics />
                                    </div>

                                    <div className="bg-white rounded-xl shadow-sm p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activities</h3>
                                        <RecentActivities />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'events' && <EventManagement />}
                        {/* Add other tab contents */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;