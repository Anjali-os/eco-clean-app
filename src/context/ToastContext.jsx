import React, { createContext, useContext, useMemo, useState } from 'react';
import { nanoid } from 'nanoid';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = ({ title, message, type = 'success' }) => {
        const id = nanoid();
        const nextToast = { id, title, message, type };
        setToasts((prev) => [...prev, nextToast]);

        window.setTimeout(() => {
            setToasts((prev) => prev.filter((item) => item.id !== id));
        }, 4200);
    };

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
    };

    const value = useMemo(
        () => ({ toasts, addToast, removeToast }),
        [toasts]
    );

    return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within ToastProvider');
    }
    return context;
};
