import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    BellIcon,
    BuildingLibraryIcon,
    CalendarIcon,
    ChevronDownIcon,
    Bars3Icon,
    MagnifyingGlassIcon,
    UserIcon,
    XMarkIcon,
    BuildingLibraryIcon as ChurchIcon
} from '@heroicons/react/24/outline';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';
import NotificationPanel from './NotificationPanel';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Ministries', path: '/ministries' },
        { name: 'Events', path: '/events' },
        { name: 'Sermons', path: '/sermons' },
        { name: 'Giving', path: '/giving' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                                <BuildingLibraryIcon className="w-8 h-8 text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-gray-900">GracePoint</span>
                                <span className="text-sm text-gray-500 font-light">Community Church</span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm ${location.pathname === item.path
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <MegaMenu />
                        </nav>

                        {/* Right side actions */}
                        <div className="flex items-center space-x-4">
                            <button type="button" className="hidden lg:flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                <CalendarIcon className="w-5 h-5 mr-2" />
                                <span>Join Sunday Service</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                                className="p-2 text-gray-600 hover:text-blue-600 relative"
                                title="Notifications"
                            >
                                <BellIcon className="w-6 h-6" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>

                            <button className="p-2 text-gray-600 hover:text-blue-600" title="Search">
                                <MagnifyingGlassIcon className="w-6 h-6" />
                            </button>

                            <Link to="/members" className="hidden lg:flex items-center px-4 py-2 text-gray-700 hover:text-blue-600 border border-gray-300 rounded-lg hover:border-blue-400 transition-colors">
                                <UserIcon className="w-5 h-5 mr-2" />
                                <span>Members Portal</span>
                            </Link>

                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="lg:hidden p-2 text-gray-600 hover:text-blue-600"
                            >
                                {isMobileMenuOpen ? (
                                    <XMarkIcon className="w-6 h-6" />
                                ) : (
                                    <Bars3Icon className="w-6 h-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && <MobileMenu />}
                </AnimatePresence>

                {/* Notification Panel */}
                {isNotificationOpen && <NotificationPanel onClose={() => setIsNotificationOpen(false)} />}
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Church Info */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                                    <ChurchIcon className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">GracePoint Church</h3>
                                    <p className="text-gray-400 text-sm">Building Faith, Community, Hope</p>
                                </div>
                            </div>
                            <p className="text-gray-400 mb-6">
                                123 Faith Avenue, Cityville ST 12345
                            </p>
                            <div className="space-y-2">
                                <p className="text-gray-400">Sunday Services: 9:00 AM & 11:00 AM</p>
                                <p className="text-gray-400">Wednesday Bible Study: 7:00 PM</p>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                            <ul className="space-y-3">
                                {navItems.map((item) => (
                                    <li key={item.name}>
                                        <Link to={item.path} className="text-gray-400 hover:text-white transition-colors">
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Ministries */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Ministries</h4>
                            <ul className="space-y-3">
                                <li><Link to="/ministries/youth" className="text-gray-400 hover:text-white">Youth Ministry</Link></li>
                                <li><Link to="/ministries/children" className="text-gray-400 hover:text-white">Children's Ministry</Link></li>
                                <li><Link to="/ministries/women" className="text-gray-400 hover:text-white">Women's Ministry</Link></li>
                                <li><Link to="/ministries/men" className="text-gray-400 hover:text-white">Men's Ministry</Link></li>
                                <li><Link to="/ministries/worship" className="text-gray-400 hover:text-white">Worship Ministry</Link></li>
                            </ul>
                        </div>

                        {/* Contact & Social */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Connect With Us</h4>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-gray-400">Phone: (123) 456-7890</p>
                                    <p className="text-gray-400">Email: info@gracepointchurch.org</p>
                                </div>
                                <div className="flex space-x-4">
                                    <a href="#" className="text-gray-400 hover:text-white">
                                        <span className="sr-only">Facebook</span>
                                        {/* Add social icons */}
                                    </a>
                                    <a href="#" className="text-gray-400 hover:text-white">
                                        <span className="sr-only">Instagram</span>
                                    </a>
                                    <a href="#" className="text-gray-400 hover:text-white">
                                        <span className="sr-only">YouTube</span>
                                    </a>
                                </div>
                                <div className="pt-4">
                                    <Link
                                        to="/contact"
                                        className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Get In Touch
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
                        <p>&copy; {new Date().getFullYear()} GracePoint Community Church. All rights reserved.</p>
                        <div className="mt-2 space-x-4">
                            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
                            <Link to="/sitemap" className="hover:text-white">Sitemap</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;