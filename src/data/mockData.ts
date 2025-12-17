import type { User, Post } from '../types';

export const mockUsers: User[] = [
    {
        id: 'u1',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'Admin',
        status: 'Active',
        createdDate: '2023-01-15T10:00:00Z',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff'
    },
    {
        id: 'u2',
        name: 'Jane Doe',
        email: 'jane@example.com',
        role: 'Editor',
        status: 'Active',
        createdDate: '2023-02-20T14:30:00Z',
        avatar: 'https://ui-avatars.com/api/?name=Jane+Doe&background=random'
    },
    {
        id: 'u3',
        name: 'John Smith',
        email: 'john@example.com',
        role: 'User',
        status: 'Inactive',
        createdDate: '2023-03-10T09:15:00Z',
        avatar: 'https://ui-avatars.com/api/?name=John+Smith&background=random'
    },
    {
        id: 'u4',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        role: 'Editor',
        status: 'Active',
        createdDate: '2023-04-05T11:20:00Z',
        avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=random'
    },
    {
        id: 'u5',
        name: 'Bob Wilson',
        email: 'bob@example.com',
        role: 'User',
        status: 'Active',
        createdDate: '2023-05-12T16:45:00Z',
        avatar: 'https://ui-avatars.com/api/?name=Bob+Wilson&background=random'
    }
];

export const mockPosts: Post[] = [
    {
        id: 'p1',
        title: 'Getting Started with React',
        category: 'Technology',
        status: 'Published',
        createdDate: '2023-06-01T10:00:00Z',
        authorId: 'u1',
        views: 1250
    },
    {
        id: 'p2',
        title: 'The Future of AI',
        category: 'Technology',
        status: 'Published',
        createdDate: '2023-06-05T14:00:00Z',
        authorId: 'u2',
        views: 980
    },
    {
        id: 'p3',
        title: '10 Tips for Productivity',
        category: 'Lifestyle',
        status: 'Draft',
        createdDate: '2023-06-10T09:30:00Z',
        authorId: 'u2',
        views: 0
    },
    {
        id: 'p4',
        title: 'Healthy Eating Habits',
        category: 'Health',
        status: 'Published',
        createdDate: '2023-06-15T12:15:00Z',
        authorId: 'u1',
        views: 450
    },
    {
        id: 'p5',
        title: 'Travel Guide to Japan',
        category: 'Travel',
        status: 'Published',
        createdDate: '2023-06-20T16:20:00Z',
        authorId: 'u4',
        views: 2100
    }
];
