export type Role = 'Admin' | 'Editor' | 'User';
export type UserStatus = 'Active' | 'Inactive';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    status: UserStatus;
    createdDate: string;
    avatar?: string;
}

export type PostStatus = 'Published' | 'Draft';

export interface Post {
    id: string;
    title: string;
    category: string;
    status: PostStatus;
    createdDate: string;
    authorId: string;
    views?: number;
}
