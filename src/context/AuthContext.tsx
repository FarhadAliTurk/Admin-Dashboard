import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types/index';
import { mockUsers } from '../data/mockData';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string) => Promise<boolean>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check local storage for logged in user
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string) => {
        // Simulate API call
        return new Promise<boolean>((resolve) => {
            setTimeout(() => {
                // Find user in "database" (mockUsers for now, or localStorage if we sync them)
                // For login simulation, we'll check against our mockUsers or just allow any email 
                // that matches a user in our system.
                // Let's implement a check against mockUsers.

                const foundUser = mockUsers.find(u => u.email === email);

                if (foundUser) {
                    setUser(foundUser);
                    localStorage.setItem('currentUser', JSON.stringify(foundUser));
                    resolve(true);
                } else {
                    // If not found in mock, reject (or for simple demo, maybe auto-create?)
                    // Requirements say "Login Page, Email & Password fields, Simple validation"
                    // We'll stick to strict mock users for "Authentication".
                    resolve(false);
                }
            }, 800);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser');
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            login,
            logout,
            isLoading
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
