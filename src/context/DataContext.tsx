import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Post } from '../types';
import { mockUsers, mockPosts } from '../data/mockData';

interface DataContextType {
    users: User[];
    posts: Post[];
    addUser: (user: Omit<User, 'id' | 'createdDate'>) => void;
    updateUser: (id: string, updates: Partial<User>) => void;
    deleteUser: (id: string) => void;
    addPost: (post: Omit<Post, 'id' | 'createdDate' | 'views'>) => void;
    updatePost: (id: string, updates: Partial<Post>) => void;
    deletePost: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [users, setUsers] = useState<User[]>(() => {
        const saved = localStorage.getItem('users');
        return saved ? JSON.parse(saved) : mockUsers;
    });

    const [posts, setPosts] = useState<Post[]>(() => {
        const saved = localStorage.getItem('posts');
        return saved ? JSON.parse(saved) : mockPosts;
    });

    useEffect(() => {
        localStorage.setItem('users', JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        localStorage.setItem('posts', JSON.stringify(posts));
    }, [posts]);

    // User Actions
    const addUser = (userData: Omit<User, 'id' | 'createdDate'>) => {
        const newUser: User = {
            ...userData,
            id: Date.now().toString(),
            createdDate: new Date().toISOString(),
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=random`
        };
        setUsers(prev => [newUser, ...prev]);
    };

    const updateUser = (id: string, updates: Partial<User>) => {
        setUsers(prev => prev.map(user => user.id === id ? { ...user, ...updates } : user));
    };

    const deleteUser = (id: string) => {
        setUsers(prev => prev.filter(user => user.id !== id));
    };

    // Post Actions
    const addPost = (postData: Omit<Post, 'id' | 'createdDate' | 'views'>) => {
        const newPost: Post = {
            ...postData,
            id: Date.now().toString(),
            createdDate: new Date().toISOString(),
            views: 0
        };
        setPosts(prev => [newPost, ...prev]);
    };

    const updatePost = (id: string, updates: Partial<Post>) => {
        setPosts(prev => prev.map(post => post.id === id ? { ...post, ...updates } : post));
    };

    const deletePost = (id: string) => {
        setPosts(prev => prev.filter(post => post.id !== id));
    };

    return (
        <DataContext.Provider value={{
            users,
            posts,
            addUser,
            updateUser,
            deleteUser,
            addPost,
            updatePost,
            deletePost
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
