import React from 'react';
import { ClockIcon } from '@heroicons/react/24/outline';

const ServiceTimes: React.FC = () => {
    const serviceTimes = [
        { day: 'Sunday', time: '8:00 AM - Morning Worship', description: 'Traditional Service' },
        { day: 'Sunday', time: '10:30 AM - Contemporary Service', description: 'Modern Worship' },
        { day: 'Sunday', time: '6:00 PM - Evening Service', description: 'Prayer & Fellowship' },
        { day: 'Wednesday', time: '7:00 PM - Bible Study', description: 'Midweek Service' },
        { day: 'Friday', time: '7:30 PM - Youth Service', description: 'Ages 13-18' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-6">
                <ClockIcon className="h-8 w-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-800">Service Times</h2>
            </div>

            <div className="space-y-4">
                {serviceTimes.map((service, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold text-gray-800">{service.day}</h3>
                            <span className="text-blue-600 font-medium">{service.time}</span>
                        </div>
                        <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-gray-700">
                    <span className="font-semibold">Note:</span> All services are streamed live on our website and YouTube channel.
                </p>
            </div>
        </div>
    );
};

export default ServiceTimes;