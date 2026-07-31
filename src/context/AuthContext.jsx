import React, { createContext, useContext, useEffect, useState } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem('eco_clean_user');
            return saved ? JSON.parse(saved) : null;
        } catch (error) {
            return null;
        }
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('eco_clean_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('eco_clean_user');
        }
    }, [user]);

    const login = ({ email, password }) => {
        const match = mockUsers.find(
            (account) => account.email.toLowerCase() === email.toLowerCase() && account.password === password
        );

        if (!match) {
            return { success: false, message: 'Invalid email or password. Please try again.' };
        }

        setUser({ id: match.id, name: match.name, email: match.email, role: match.role, avatar: match.avatar });
        return { success: true };
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
