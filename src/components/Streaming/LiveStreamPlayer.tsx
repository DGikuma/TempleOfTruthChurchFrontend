import React, { useState, useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';
import {
    PlayIcon,
    PauseIcon,
    SpeakerWaveIcon,
    ArrowsPointingOutIcon,
    ChatBubbleLeftRightIcon,
    UserGroupIcon
} from '@heroicons/react/24/outline';
import LiveChat from './LiveChat';
import LiveStats from './LiveStats';

const LiveStreamPlayer: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(true);
    const [volume, setVolume] = useState(0.8);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showChat, setShowChat] = useState(true);
    const [currentViewers, setCurrentViewers] = useState(1247);
    const playerRef = useRef<HTMLDivElement>(null);

    // Simulate viewer count updates
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentViewers(prev => prev + Math.floor(Math.random() * 10) - 3);
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const streamUrl = 'https://www.youtube.com/watch?v=your-stream-url'; // Replace with actual stream URL

    return (
        <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex flex-col lg:flex-row">
                {/* Video Player */}
                <div className="lg:w-3/4 relative">
                    <div className="aspect-video bg-black relative">
                        <ReactPlayer
                            url={streamUrl}
                            playing={isPlaying}
                            volume={volume}
                            width="100%"
                            height="100%"
                            controls={false}
                        />

                        {/* Custom Controls */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <button
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                                        aria-label={isPlaying ? "Pause" : "Play"}
                                    >
                                        {isPlaying ? (
                                            <PauseIcon className="w-6 h-6 text-white" />
                                        ) : (
                                            <PlayIcon className="w-6 h-6 text-white" />
                                        )}
                                    </button>

                                    <div className="flex items-center space-x-2">
                                        <SpeakerWaveIcon className="w-5 h-5 text-white" />
                                        <input
                                            type="range"
                                            min="0"
                                            max="1"
                                            step="0.1"
                                            value={volume}
                                            onChange={(e) => setVolume(parseFloat(e.target.value))}
                                            className="w-24 accent-white"
                                            aria-label="Volume"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4">
                                    <button
                                        onClick={() => setShowChat(!showChat)}
                                        className={`p-2 rounded-lg ${showChat ? 'bg-blue-600' : 'bg-white/20'
                                            } hover:bg-blue-600 transition-colors`}
                                        aria-label={showChat ? "Hide Chat" : "Show Chat"}
                                    >
                                        <ChatBubbleLeftRightIcon className="w-5 h-5 text-white" />
                                    </button>

                                    <button
                                        onClick={() => setIsFullscreen(!isFullscreen)}
                                        className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                                        aria-label="Fullscreen"
                                    >
                                        <ArrowsPointingOutIcon className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Live Badge and Info */}
                        <div className="absolute top-4 left-4">
                            <div className="flex items-center space-x-2">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-600 text-white">
                                    <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                                    LIVE
                                </span>
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-800/80 backdrop-blur-sm text-white">
                                    <UserGroupIcon className="w-4 h-4 mr-2" />
                                    {currentViewers.toLocaleString()} watching
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Stream Info */}
                    <div className="p-6 bg-gray-800">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">
                                    Sunday Morning Worship Service
                                </h3>
                                <p className="text-gray-300">
                                    Join us for worship, prayer, and a message from Pastor John
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-gray-300">November 19, 2023</p>
                                <p className="text-gray-400 text-sm">9:00 AM - 10:30 AM</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat Panel */}
                {showChat && (
                    <div className="lg:w-1/4 bg-gray-800 border-l border-gray-700">
                        <LiveChat />
                    </div>
                )}
            </div>

            {/* Live Stats */}
            <LiveStats />
        </div>
    );
};

export default LiveStreamPlayer;