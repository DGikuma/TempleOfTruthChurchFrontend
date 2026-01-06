import React from 'react';
import { PlayIcon, SpeakerWaveIcon, CalendarIcon } from '@heroicons/react/24/outline';

const SermonHighlights: React.FC = () => {
    const sermons = [
        {
            title: 'The Power of Faith',
            preacher: 'Pastor John Smith',
            date: 'Jan 7, 2024',
            duration: '45:22',
            series: 'Living by Faith',
            thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop'
        },
        {
            title: 'Overcoming Fear',
            preacher: 'Rev. Sarah Johnson',
            date: 'Dec 31, 2023',
            duration: '38:15',
            series: 'New Year, New Beginnings',
            thumbnail: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w-400&h=225&fit=crop'
        },
        {
            title: 'Love Your Neighbor',
            preacher: 'Pastor Michael Chen',
            date: 'Dec 24, 2023',
            duration: '52:10',
            series: 'Christmas Special',
            thumbnail: 'https://images.unsplash.com/photo-1544717305-99670f9c28f4?w=400&h=225&fit=crop'
        },
    ];

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Sermon Highlights</h2>
                <button className="text-blue-600 hover:text-blue-800 font-medium">
                    View Archive
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sermons.map((sermon, index) => (
                    <div key={index} className="group cursor-pointer">
                        <div className="relative overflow-hidden rounded-lg">
                            <img
                                src={sermon.thumbnail}
                                alt={sermon.title}
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <PlayIcon className="h-12 w-12 text-white" />
                            </div>
                            <div className="absolute top-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                                {sermon.duration}
                            </div>
                        </div>

                        <div className="mt-4">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                                    {sermon.title}
                                </h3>
                                <SpeakerWaveIcon className="h-5 w-5 text-gray-400" />
                            </div>

                            <p className="text-gray-600 text-sm mt-1">{sermon.preacher}</p>

                            <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center text-gray-500 text-sm">
                                    <CalendarIcon className="h-4 w-4 mr-1" />
                                    {sermon.date}
                                </div>
                                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                    {sermon.series}
                                </span>
                            </div>

                            <div className="flex space-x-2 mt-4">
                                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors">
                                    Watch Now
                                </button>
                                <button className="px-4 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 rounded-lg transition-colors">
                                    Download
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SermonHighlights;