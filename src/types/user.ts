export interface User {
    id: string;
    name: string;
    email: string;
}

export type AuthState = {
    user: User | null;
    isAuthenticated: boolean;
    setAuth : (user: User | null)=> void;
    logout: () => void;
}