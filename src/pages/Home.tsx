import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    PlayIcon,
    CalendarDaysIcon,
    MapPinIcon,
    ClockIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';
import ServiceTimes from '../components/Home/ServiceTimes';
import UpcomingEvents from '../components/Home/UpcomingEvents';
import LiveStreamPlayer from '../components/Streaming/LiveStreamPlayer';
import SermonHighlights from '../components/Home/SermonHighlights';
import Testimonials from '../components/Home/Testimonials';
import StatsCounter from '../components/Home/StatsCounter';

const Home: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const heroSlides = [
        {
            image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=3840&q=80',
            title: 'Welcome Home',
            subtitle: 'A Place of Worship, Community, and Growth',
            cta: 'Join Us This Sunday',
            verse: '"For where two or three gather in my name, there am I with them." - Matthew 18:20'
        },
        {
            image: 'https://images.unsplash.com/photo-1508357941501-0924cf312bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=3840&q=80',
            title: 'Building Faith',
            subtitle: 'Deepen Your Relationship with God',
            cta: 'Explore Our Ministries',
            verse: '"Trust in the Lord with all your heart" - Proverbs 3:5'
        },
        {
            image: 'https://images.unsplash.com/photo-1544764200-d4d5d4e2982b?ixlib=rb-4.0.3&auto=format&fit=crop&w=3840&q=80',
            title: 'Serving Community',
            subtitle: 'Making a Difference Together',
            cta: 'Get Involved',
            verse: '"Serve one another humbly in love." - Galatians 5:13'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative">
            {/* Hero Slider */}
            <div className="relative h-screen overflow-hidden">
                {heroSlides.map((slide, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: index === currentSlide ? 1 : 0,
                            scale: index === currentSlide ? 1 : 1.1
                        }}
                        transition={{ duration: 1 }}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'z-10' : 'z-0'
                            }`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 z-10" />
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 z-20 flex items-center">
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                                <motion.div
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="max-w-3xl"
                                >
                                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                                        {slide.title}
                                    </h1>
                                    <p className="text-xl md:text-2xl text-gray-200 mb-8">
                                        {slide.subtitle}
                                    </p>
                                    <p className="text-lg text-blue-200 italic mb-10">
                                        {slide.verse}
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <button className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center group">
                                            {slide.cta}
                                            <ChevronRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                        <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-lg font-semibold rounded-lg hover:bg-white/20 transition-colors border border-white/20 flex items-center justify-center">
                                            <PlayIcon className="w-5 h-5 mr-2" />
                                            Watch Live
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* Slide Indicators */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all ${index === currentSlide
                                ? 'bg-white w-8'
                                : 'bg-white/50 hover:bg-white/80'
                                }`}
                        />
                    ))}
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="text-white"
                    >
                        <ChevronRightIcon className="w-6 h-6 transform rotate-90" />
                    </motion.div>
                </div>
            </div>

            {/* Quick Info Bar */}
            <div className="relative z-20 -mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ServiceTimes />

                        <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:-translate-y-1 transition-transform duration-300">
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                    <MapPinIcon className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Location</h3>
                                    <p className="text-gray-600 mb-4">
                                        123 Faith Avenue, Cityville ST 12345
                                    </p>
                                    <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                                        Get Directions
                                        <ChevronRightIcon className="w-4 h-4 ml-1" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-8 text-white transform hover:-translate-y-1 transition-transform duration-300">
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <ClockIcon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2">Live Stream</h3>
                                    <p className="mb-4">
                                        Join us online every Sunday at 9:00 AM & 11:00 AM
                                    </p>
                                    <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                                        Watch Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Sections */}
            <div className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Live Stream Section */}
                    <section className="mb-20">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900">Live Stream</h2>
                                <p className="text-gray-600 mt-2">Join our worship service from anywhere</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                                    <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
                                    LIVE NOW
                                </span>
                                <button className="text-blue-600 hover:text-blue-700 font-semibold">
                                    View Schedule →
                                </button>
                            </div>
                        </div>
                        <LiveStreamPlayer />
                    </section>

                    {/* Stats Counter */}
                    <StatsCounter />

                    {/* Upcoming Events */}
                    <section className="mb-20">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
                                <p className="text-gray-600 mt-2">Join us for fellowship and growth</p>
                            </div>
                            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold">
                                View All Events
                            </button>
                        </div>
                        <UpcomingEvents />
                    </section>

                    {/* Sermon Highlights */}
                    <section className="mb-20">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900">Recent Sermons</h2>
                                <p className="text-gray-600 mt-2">Messages to inspire and guide you</p>
                            </div>
                            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                                Browse Sermon Library
                            </button>
                        </div>
                        <SermonHighlights />
                    </section>

                    {/* Testimonials */}
                    <Testimonials />
                </div>
            </div>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Take the Next Step?
                    </h2>
                    <p className="text-xl text-blue-100 mb-10">
                        Join our community and grow in faith together.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-white text-blue-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                            Become a Member
                        </button>
                        <button className="px-8 py-4 bg-transparent border-2 border-white text-white text-lg font-semibold rounded-lg hover:bg-white/10 transition-colors">
                            Schedule a Visit
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;