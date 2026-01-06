import React, { createContext, useContext, useState, useCallback } from 'react';

interface LoadingContextType {
    loading: boolean;
    setLoading: (loading: boolean) => void;
    withLoading: <T>(promise: Promise<T>) => Promise<T>;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const useLoading = () => {
    const context = useContext(LoadingContext);
    if (!context) {
        throw new Error('useLoading must be used within a LoadingProvider');
    }
    return context;
};

interface LoadingProviderProps {
    children: React.ReactNode;
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({ children }) => {
    const [loading, setLoading] = useState(false);

    const withLoading = useCallback(async <T,>(promise: Promise<T>): Promise<T> => {
        setLoading(true);
        try {
            const result = await promise;
            return result;
        } finally {
            setLoading(false);
        }
    }, []);

    const value = {
        loading,
        setLoading,
        withLoading,
    };

    return (
        <LoadingContext.Provider value= { value } >
        { children }
    {
        loading && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" >
                <div className="bg-white p-6 rounded-lg shadow-xl" >
                    <div className="flex items-center space-x-3" >
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" > </div>
                            < span className = "text-gray-700" > Loading...</span>
                                </div>
                                </div>
                                </div>
      )}
</LoadingContext.Provider>
  );
};