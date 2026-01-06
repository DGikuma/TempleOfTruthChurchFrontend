import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000, // 30 seconds
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Important for cookies/auth
});

// Request interceptor for adding auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Handle token expiration (401)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Attempt to refresh token
                const refreshToken = localStorage.getItem('refresh_token');
                if (!refreshToken) {
                    throw new Error('No refresh token available');
                }

                const response = await axios.post(
                    `${API_BASE_URL}/auth/refresh-token`,
                    {},
                    { withCredentials: true }
                );

                const { accessToken } = response.data.data;

                // Store new token
                localStorage.setItem('access_token', accessToken);

                // Update authorization header
                originalRequest.headers.Authorization = `Bearer ${accessToken}`;

                // Retry original request
                return api(originalRequest);
            } catch (refreshError) {
                // Refresh failed - clear auth and redirect to login
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');

                if (window.location.pathname !== '/login') {
                    window.location.href = '/login';
                }

                return Promise.reject(refreshError);
            }
        }

        // Handle other errors
        if (error.response) {
            // Server responded with error
            const { status, data } = error.response;

            switch (status) {
                case 400:
                    console.error('Bad Request:', data);
                    break;
                case 403:
                    console.error('Forbidden:', data);
                    break;
                case 404:
                    console.error('Not Found:', data);
                    break;
                case 429:
                    console.error('Rate Limited:', data);
                    break;
                case 500:
                    console.error('Server Error:', data);
                    break;
                default:
                    console.error(`Error ${status}:`, data);
            }
        } else if (error.request) {
            // Request made but no response
            console.error('Network Error:', error.message);
        } else {
            // Something else happened
            console.error('Error:', error.message);
        }

        return Promise.reject(error);
    }
);

// API endpoints configuration
export const API_ENDPOINTS = {
    // Auth
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        REFRESH_TOKEN: '/auth/refresh-token',
        FORGOT_PASSWORD: '/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',
        VERIFY_EMAIL: '/auth/verify-email',
        ME: '/auth/me',
    },

    // Users
    USERS: {
        BASE: '/users',
        PROFILE: '/users/profile',
        AVATAR: '/users/profile/avatar',
        ADDRESS: '/users/profile/address',
        FAMILY: '/users/family',
        GROUPS: '/users/groups',
        STATS: '/users/stats/summary',
    },

    // Events
    EVENTS: {
        BASE: '/events',
        REGISTER: (id: string) => `/events/${id}/register`,
        REGISTRATION: (id: string) => `/events/${id}/registration`,
        REGISTRATIONS: (id: string) => `/events/${id}/registrations`,
        CHECK_IN: (id: string) => `/events/${id}/check-in`,
        STATS: (id: string) => `/events/${id}/stats`,
        IMAGE: (id: string) => `/events/${id}/image`,
    },

    // Sermons
    SERMONS: {
        BASE: '/sermons',
        FEATURED: '/sermons/featured',
        SERIES: '/sermons/series',
        VIEW: (id: string) => `/sermons/${id}/view`,
        LIKE: (id: string) => `/sermons/${id}/like`,
        DOWNLOAD: (id: string, type: string) => `/sermons/${id}/download/${type}`,
        LIKED: '/sermons/user/liked',
        HISTORY: '/sermons/user/history',
    },

    // Donations
    DONATIONS: {
        BASE: '/donations',
        PAYMENT_INTENT: '/donations/create-payment-intent',
        PAYPAL_ORDER: '/donations/create-paypal-order',
        MY_DONATIONS: '/donations/my-donations',
        RECURRING: '/donations/setup-recurring',
        RECEIPT: (id: string) => `/donations/my-donations/${id}/receipt`,
        TAX_SUMMARY: (year: string) => `/donations/my-donations/tax-summary/${year}`,
    },

    // Prayer
    PRAYER: {
        PUBLIC: '/prayers/public',
        SUBMIT: '/prayers/submit',
        MY_REQUESTS: '/prayers/my-requests',
        WALL: '/prayers/prayer-wall',
        PRAY: (id: string) => `/prayers/prayer-wall/${id}/pray`,
        PRAYERS: (id: string) => `/prayers/prayer-wall/${id}/prayers`,
        GROUPS: '/prayers/groups',
    },

    // Media
    MEDIA: {
        BASE: '/media',
        GALLERY: '/media/gallery',
        THUMBNAILS: '/media/sermon-thumbnails',
        EVENT_GALLERY: (id: string) => `/media/event-gallery/${id}`,
        UPLOAD: '/media/upload',
        MY_UPLOADS: '/media/my-uploads',
    },

    // Streaming
    STREAMING: {
        LIVE: '/streaming/live',
        UPCOMING: '/streaming/upcoming',
        INFO: (id: string) => `/streaming/${id}/info`,
        CONNECT: (id: string) => `/streaming/${id}/connect`,
        CHAT_HISTORY: (id: string) => `/streaming/${id}/chat/history`,
        JOIN: (id: string) => `/streaming/${id}/join`,
        LEAVE: (id: string) => `/streaming/${id}/leave`,
        CHAT: (id: string) => `/streaming/${id}/chat`,
        LIKE: (id: string) => `/streaming/${id}/like`,
        QUESTIONS: (id: string) => `/streaming/${id}/questions`,
        POLLS: (id: string, pollId: string) => `/streaming/${id}/polls/${pollId}`,
    },

    // Admin
    ADMIN: {
        DASHBOARD_STATS: '/admin/dashboard/stats',
        USERS_OVERVIEW: '/admin/users/overview',
        INVITE_USER: '/admin/users/invite',
        BULK_IMPORT: '/admin/users/bulk-import',
        EXPORT_USERS: '/admin/users/export',
        GIVING_OVERVIEW: '/admin/giving/overview',
        PROCESS_OFFLINE: '/admin/giving/process-offline',
        ATTENDANCE_OVERVIEW: '/admin/attendance/overview',
        RECORD_ATTENDANCE: '/admin/attendance/record',
        BULK_ATTENDANCE: '/admin/attendance/bulk-record',
        CREATE_ANNOUNCEMENT: '/admin/communications/announcement',
        ANNOUNCEMENTS: '/admin/communications/announcements',
        NEWSLETTER: '/admin/communications/newsletter',
        FINANCIAL_REPORT: '/admin/reports/financial',
        ATTENDANCE_REPORT: '/admin/reports/attendance',
        MEMBERSHIP_REPORT: '/admin/reports/membership',
        SETTINGS: '/admin/settings',
        EMAIL_TEMPLATES: '/admin/settings/email-templates',
        CREATE_BACKUP: '/admin/backup/create',
        LIST_BACKUPS: '/admin/backup/list',
        RESTORE_BACKUP: '/admin/backup/restore',
        ACCESS_LOGS: '/admin/logs/access',
        ERROR_LOGS: '/admin/logs/error',
    },
};

// WebSocket configuration
export const WS_CONFIG = {
    URL: process.env.REACT_APP_WS_URL || 'ws://localhost:5000',
    RECONNECT_INTERVAL: 5000,
    MAX_RECONNECT_ATTEMPTS: 5,
};

// File upload configuration
export const UPLOAD_CONFIG = {
    MAX_FILE_SIZE: 100 * 1024 * 1024, // 100MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/mpeg', 'video/quicktime'],
    ALLOWED_AUDIO_TYPES: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'],
    ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'text/plain'],
};

// Application configuration
export const APP_CONFIG = {
    SITE_NAME: 'GracePoint Church',
    SITE_URL: process.env.REACT_APP_SITE_URL || 'http://localhost:3000',
    CONTACT_EMAIL: 'info@gracepointchurch.org',
    CONTACT_PHONE: '(123) 456-7890',
    ADDRESS: '123 Faith Avenue, Cityville ST 12345',
    SERVICE_TIMES: {
        sunday: ['9:00 AM', '11:00 AM'],
        wednesday: '7:00 PM',
    },
    SOCIAL_MEDIA: {
        facebook: 'https://facebook.com/gracepointchurch',
        instagram: 'https://instagram.com/gracepointchurch',
        youtube: 'https://youtube.com/gracepointchurch',
        twitter: 'https://twitter.com/gracepointchurch',
    },
};

export default api;