import React from 'react';
import { CalendarIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const UpcomingEvents: React.FC = () => {
    const events = [
        {
            title: 'Family Fun Day',
            date: 'Jan 15, 2024',
            time: '10:00 AM - 2:00 PM',
            location: 'Church Grounds',
            type: 'Family'
        },
        {
            title: 'Men\'s Breakfast',
            date: 'Jan 20, 2024',
            time: '8:00 AM - 10:00 AM',
            location: 'Fellowship Hall',
            type: 'Men'
        },
        {
            title: 'Women\'s Conference',
            date: 'Jan 27, 2024',
            time: '9:00 AM - 4:00 PM',
            location: 'Main Sanctuary',
            type: 'Women'
        },
        {
            title: 'Youth Camp',
            date: 'Feb 2-4, 2024',
            time: 'All Day',
            location: 'Mountain Retreat',
            type: 'Youth'
        },
    ];

    const getTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            'Family': 'bg-green-100 text-green-800',
            'Men': 'bg-blue-100 text-blue-800',
            'Women': 'bg-pink-100 text-pink-800',
            'Youth': 'bg-purple-100 text-purple-800',
        };
        return colors[type] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center">
                    <CalendarIcon className="h-8 w-8 text-blue-600 mr-3" />
                    <h2 className="text-2xl font-bold text-gray-800">Upcoming Events</h2>
                </div>
                <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                    View All <ChevronRightIcon className="h-4 w-4 ml-1" />
                </button>
            </div>

            <div className="space-y-4">
                {events.map((event, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-semibold text-lg text-gray-800">{event.title}</h3>
                                <div className="flex items-center mt-2 text-gray-600">
                                    <CalendarIcon className="h-4 w-4 mr-1" />
                                    <span className="text-sm">{event.date} • {event.time}</span>
                                </div>
                                <p className="text-gray-600 text-sm mt-1">{event.location}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(event.type)}`}>
                                {event.type}
                            </span>
                        </div>
                        <button className="mt-4 w-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-2 rounded-lg transition-colors">
                            RSVP Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UpcomingEvents;