import React, { createContext, useContext, useState, useCallback } from 'react';

interface Toast {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
    duration?: number;
}

interface ToastContextType {
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

interface ToastProviderProps {
    children: React.ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
        const id = Date.now().toString();
        const newToast = { ...toast, id };

        setToasts((prev) => [...prev, newToast]);

        // Auto remove toast after duration
        if (toast.duration !== 0) {
            setTimeout(() => {
                removeToast(id);
            }, toast.duration || 5000);
        }
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    const value = {
        toasts,
        addToast,
        removeToast,
    };

    return (
        <ToastContext.Provider value= { value } >
        { children }
        < ToastContainer />
        </ToastContext.Provider>
  );
};

const ToastContainer: React.FC = () => {
    const { toasts, removeToast } = useToast();

    if (toasts.length === 0) return null;

    return (
        <div className= "fixed top-4 right-4 z-50 space-y-2 max-w-md" >
        {
            toasts.map((toast) => (
                <ToastItem key= { toast.id } toast = { toast } onClose = {() => removeToast(toast.id)} />
      ))}
</div>
  );
};

const ToastItem: React.FC<{ toast: Toast; onClose: () => void }> = ({ toast, onClose }) => {
    const bgColor = {
        success: 'bg-green-50 border-green-200',
        error: 'bg-red-50 border-red-200',
        warning: 'bg-yellow-50 border-yellow-200',
        info: 'bg-blue-50 border-blue-200',
    }[toast.type];

    const textColor = {
        success: 'text-green-800',
        error: 'text-red-800',
        warning: 'text-yellow-800',
        info: 'text-blue-800',
    }[toast.type];

    const icon = {
        success: '✓',
        error: '✗',
        warning: '⚠',
        info: 'ℹ',
    }[toast.type];

    return (
        <div className= {`${bgColor} border rounded-lg shadow-lg p-4 flex items-start`
}>
    <div className={ `flex-shrink-0 w-6 h-6 ${textColor} font-bold` }>
        { icon }
        </div>
        < div className = "ml-3 flex-1" >
        {
            toast.title && (
                <h3 className={ `text-sm font-semibold ${textColor}` }>
                    { toast.title }
                    </h3>
        )}
<p className={ `text-sm ${textColor}` }>
    { toast.message }
    </p>
    </div>
    < button
onClick = { onClose }
className = "ml-4 text-gray-400 hover:text-gray-600"
    >
        ×
</button>
    </div>
  );
};