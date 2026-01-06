// User Types
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    avatar?: string;
    role: 'SUPER_ADMIN' | 'ADMIN' | 'PASTOR' | 'LEADER' | 'MEMBER' | 'GUEST';
    status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING';
    emailVerified: boolean;
    phoneVerified?: boolean;
    birthDate?: string;
    gender?: 'MALE' | 'FEMALE' | 'OTHER';
    maritalStatus?: 'SINGLE' | 'MARRIED' | 'DIVORCED' | 'WIDOWED';
    baptismDate?: string;
    membershipDate?: string;
    lastLogin?: string;
    createdAt: string;
    updatedAt: string;
    address?: Address;
    familyMembers?: User[];
}

export interface Address {
    id: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    coordinates?: string;
}

// Event Types
export interface Event {
    id: string;
    title: string;
    description: string;
    shortDescription?: string;
    startDate: string;
    endDate?: string;
    location: string;
    venue?: string;
    isOnline: boolean;
    onlineLink?: string;
    category: 'WORSHIP' | 'BIBLE_STUDY' | 'FELLOWSHIP' | 'OUTREACH' | 'YOUTH' | 'CHILDREN' | 'MEN' | 'WOMEN' | 'SPECIAL';
    image?: string;
    maxAttendees?: number;
    isRegistrationRequired: boolean;
    registrationDeadline?: string;
    status: 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
    createdAt: string;
    updatedAt: string;
}

export interface EventRegistration {
    id: string;
    eventId: string;
    userId: string;
    status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'WAITLIST';
    guests: number;
    notes?: string;
    checkedIn: boolean;
    checkedInAt?: string;
    createdAt: string;
    event?: Event;
    user?: User;
}

// Sermon Types
export interface Sermon {
    id: string;
    title: string;
    description: string;
    preacher: string;
    preacherId?: string;
    date: string;
    duration: number;
    series?: string;
    biblePassage?: string;
    videoUrl?: string;
    audioUrl?: string;
    thumbnail?: string;
    transcript?: string;
    views: number;
    downloads: number;
    likes: number;
    tags: string[];
    isLive: boolean;
    liveStreamId?: string;
    createdAt: string;
    updatedAt: string;
}

// Donation Types
export interface Donation {
    id: string;
    userId?: string;
    donorName: string;
    donorEmail: string;
    donorPhone?: string;
    amount: number;
    currency: string;
    paymentMethod: 'STRIPE' | 'PAYPAL' | 'CASH' | 'CHECK' | 'BANK_TRANSFER' | 'MOBILE_MONEY';
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
    transactionId?: string;
    receiptNumber: string;
    designation?: 'GENERAL' | 'MISSIONS' | 'BUILDING' | 'BENEVOLENCE' | 'YOUTH' | 'MEDIA' | 'SPECIFIED';
    frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
    notes?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    updatedAt: string;
    user?: User;
}

// Prayer Types
export interface PrayerRequest {
    id: string;
    userId?: string;
    title: string;
    description: string;
    isAnonymous: boolean;
    isPublic: boolean;
    status: 'PENDING' | 'PRAYED' | 'ANSWERED';
    category: 'HEALING' | 'FINANCIAL' | 'RELATIONSHIP' | 'GUIDANCE' | 'THANKSGIVING' | 'OTHER';
    prayedBy?: User[];
    response?: string;
    createdAt: string;
    updatedAt: string;
    user?: User;
    prayerCount?: number;
    prayedByMe?: boolean;
}

// Media Types
export interface Media {
    id: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    url: string;
    thumbnail?: string;
    width?: number;
    height?: number;
    duration?: number;
    category: 'SERMON' | 'EVENT' | 'PROFILE' | 'DOCUMENT' | 'GALLERY' | 'LIVE_STREAM';
    tags: string[];
    uploadedById: string;
    isPublic: boolean;
    metadata?: Record<string, any>;
    createdAt: string;
    uploadedBy?: User;
}

// Group Types
export interface Group {
    id: string;
    name: string;
    description: string;
    type: 'SMALL_GROUP' | 'MINISTRY' | 'SERVICE_TEAM' | 'COMMITTEE' | 'CLASS' | 'PRAYER';
    leaderId: string;
    meetingDay?: string;
    meetingTime?: string;
    location?: string;
    isActive: boolean;
    maxMembers?: number;
    image?: string;
    tags: string[];
    createdAt: string;
    updatedAt: string;
    leader?: User;
    members?: GroupMember[];
    memberCount?: number;
}

export interface GroupMember {
    id: string;
    groupId: string;
    userId: string;
    role: 'LEADER' | 'ASSISTANT' | 'MEMBER' | 'GUEST';
    joinedAt: string;
    status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
    user?: User;
    group?: Group;
}

// Streaming Types
export interface Stream {
    id: string;
    sermonId: string;
    title: string;
    description: string;
    scheduledStartTime: string;
    preacher?: string;
    preacherId?: string;
    category: 'SUNDAY_SERVICE' | 'BIBLE_STUDY' | 'PRAYER_MEETING' | 'SPECIAL_EVENT' | 'YOUTH' | 'OTHER';
    estimatedDuration?: number;
    isPublic: boolean;
    allowChat: boolean;
    allowQuestions: boolean;
    moderateChat: boolean;
    status: 'SCHEDULED' | 'LIVE' | 'ENDING' | 'ENDED' | 'CANCELLED';
    viewerCount: number;
    chatMessageCount: number;
    createdAt: string;
    updatedAt: string;
    sermon?: Sermon;
}

export interface ChatMessage {
    id: string;
    streamId: string;
    userId?: string;
    userName: string;
    userAvatar?: string;
    message: string;
    type: 'message' | 'prayer' | 'question' | 'testimony';
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'DELETED';
    moderationReason?: string;
    metadata?: Record<string, any>;
    createdAt: string;
    user?: User;
}

// API Response Types
export interface ApiResponse<T = any> {
    status: 'success' | 'error';
    message?: string;
    data?: T;
    errors?: Record<string, string[]>;
    pagination?: Pagination;
}

export interface Pagination {
    page: number;
    limit: number;
    total: number;
    pages: number;
}

// Form Types
export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    birthDate?: string;
    gender?: string;
    maritalStatus?: string;
}

export interface DonationFormData {
    amount: number;
    currency: string;
    donorName: string;
    donorEmail: string;
    designation: string;
    frequency: 'ONE_TIME' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
    specifiedDesignation?: string;
    anonymous?: boolean;
    paymentMethodId?: string;
}

// Socket Events
export interface SocketEvent {
    type: string;
    data: any;
}

export interface StreamStats {
    viewerCount: number;
    chatMessageCount: number;
    likeCount: number;
    questionCount: number;
}