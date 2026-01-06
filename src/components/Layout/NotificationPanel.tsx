import React from 'react';

interface NotificationPanelProps {
    onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ onClose }) => {
    return (
        <div className="fixed right-4 top-16 w-80 bg-white shadow-lg rounded-lg z-50">
            <div className="p-4 border-b flex justify-between items-center">
                <h3 className="font-semibold">Notifications</h3>
                <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                    Close
                </button>
            </div>
            {/* ...existing content... */}
        </div>
    );
};

export default NotificationPanel;