import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);
const USER_STORAGE_KEY = 'eco_clean_users';
const CURRENT_USER_KEY = 'eco_clean_current_user';

const getPersistedUsers = () => {
    try {
        const stored = localStorage.getItem(USER_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

const getPersistedUser = () => {
    try {
        const stored = localStorage.getItem(CURRENT_USER_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

const buildUser = (user) => ({
    points: 250,
    rewardsUnlocked: 0,
    location: 'Community Area',
    ...user
});

export const AuthProvider = ({ children }) => {
    const [storedUsers, setStoredUsers] = useState(() => getPersistedUsers());
    const [user, setUser] = useState(() => {
        const saved = getPersistedUser();
        return saved ? buildUser(saved) : null;
    });

    const allUsers = useMemo(
        () => [...mockUsers.map(buildUser), ...storedUsers.map(buildUser)],
        [storedUsers]
    );

    useEffect(() => {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(storedUsers));
    }, [storedUsers]);

    useEffect(() => {
        if (user) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        } else {
            localStorage.removeItem(CURRENT_USER_KEY);
        }
    }, [user]);

    const login = ({ email, password }) => {
        const match = allUsers.find(
            (account) => account.email.toLowerCase() === email.toLowerCase() && account.password === password
        );

        if (!match) {
            return { success: false, message: 'Invalid email or password. Please try again.' };
        }

        const loggedUser = buildUser(match);
        setUser(loggedUser);
        return { success: true, user: loggedUser };
    };

    const signUp = ({ name, email, password, role, location }) => {
        const exists = allUsers.some((account) => account.email.toLowerCase() === email.toLowerCase());
        if (exists) {
            return { success: false, message: 'An account already exists with that email address.' };
        }

        const newUser = buildUser({
            id: `user-${Date.now()}`,
            name,
            email,
            password,
            role,
            location: location || 'Community Area',
            avatar: name
                .split(' ')
                .map((part) => part.slice(0, 1))
                .join('')
                .toUpperCase(),
            points: 250,
            rewardsUnlocked: 0
        });

        setStoredUsers((prev) => [...prev, newUser]);
        setUser(newUser);
        return { success: true, user: newUser };
    };

    const updateProfile = (updates) => {
        if (!user) return;

        const updatedUser = buildUser({
            ...user,
            ...updates,
            avatar:
                updates.avatar ||
                (updates.name
                    ? updates.name
                        .split(' ')
                        .map((part) => part.slice(0, 1))
                        .join('')
                        .toUpperCase()
                    : user.avatar)
        });

        setUser(updatedUser);
        setStoredUsers((prev) => {
            const index = prev.findIndex((item) => item.id === updatedUser.id);
            if (index >= 0) {
                const next = [...prev];
                next[index] = updatedUser;
                return next;
            }
            return [...prev, updatedUser];
        });
    };

    const redeemRewards = (cost = 100) => {
        if (!user) {
            return { success: false, message: 'Sign in to redeem rewards.' };
        }

        if (user.points < cost) {
            return { success: false, message: 'Not enough points to unlock a reward yet.' };
        }

        const updatedUser = buildUser({
            ...user,
            points: user.points - cost,
            rewardsUnlocked: (user.rewardsUnlocked || 0) + 1
        });

        setUser(updatedUser);
        setStoredUsers((prev) => {
            const index = prev.findIndex((item) => item.id === updatedUser.id);
            if (index >= 0) {
                const next = [...prev];
                next[index] = updatedUser;
                return next;
            }
            return [...prev, updatedUser];
        });

        return { success: true, points: updatedUser.points, rewardsUnlocked: updatedUser.rewardsUnlocked };
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, signUp, updateProfile, redeemRewards }}>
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
