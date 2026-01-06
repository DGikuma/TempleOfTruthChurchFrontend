import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';

// Create pages with proper imports or create placeholders
const About = () => <div>About Page</div>;
const Ministries = () => <div>Ministries Page</div>;
const Events = () => <div>Events Page</div>;
const Sermons = () => <div>Sermons Page</div>;
const Giving = () => <div>Giving Page</div>;
const Contact = () => <div>Contact Page</div>;
const LiveStream = () => <div>LiveStream Page</div>;
const AdminDashboard = () => <div>Admin Dashboard Page</div>;
const MembersPortal = () => <div>Members Portal Page</div>;

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client= { queryClient } >
        <Router>
        <Layout>
        <Routes>
        <Route path="/" element = {< Home />} />
            < Route path = "/about" element = {< About />} />
                < Route path = "/ministries" element = {< Ministries />} />
                    < Route path = "/events" element = {< Events />} />
                        < Route path = "/sermons" element = {< Sermons />} />
                            < Route path = "/giving" element = {< Giving />} />
                                < Route path = "/contact" element = {< Contact />} />
                                    < Route path = "/live" element = {< LiveStream />} />
                                        < Route path = "/admin" element = {< AdminDashboard />} />
                                            < Route path = "/members" element = {< MembersPortal />} />
                                                </Routes>
                                                </Layout>
                                                </Router>
                                                </QueryClientProvider>
    );
}

export default App;