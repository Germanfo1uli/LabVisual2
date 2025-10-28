export type UserRole = 'admin' | 'user' | 'moderator';

export interface User {
    id: number;
    name: string;
    email: string;
    roles: UserRole[];
    status: boolean;
    lastLogin: string;
}

export interface UserTableProps {
    users: User[];
    onUserSelect?: (user: User) => void;
    onRowClick?: (user: User) => void;
    onStatusChange?: (userId: number, newStatus: boolean) => void;
}