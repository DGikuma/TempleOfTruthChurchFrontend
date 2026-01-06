import React, { useState } from 'react';

const LiveChat: React.FC = () => {
    const [messages, setMessages] = useState<string[]>([
        'Welcome to the live chat!',
        'Be kind and respectful.'
    ]);
    const [input, setInput] = useState('');

    const send = () => {
        if (!input.trim()) return;
        setMessages(prev => [...prev, input.trim()]);
        setInput('');
    };

    return (
        <div className="flex flex-col h-full p-4">
            <div className="flex-1 overflow-auto mb-4 space-y-2">
                {messages.map((m, i) => (
                    <div key={i} className="text-sm text-gray-200 bg-gray-900/40 p-2 rounded">
                        {m}
                    </div>
                ))}
            </div>

            <div className="flex items-center space-x-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 rounded bg-gray-700 text-white text-sm focus:outline-none"
                />
                <button
                    onClick={send}
                    className="px-3 py-2 bg-blue-600 rounded text-white text-sm"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default LiveChat;