import { create} from "zustand";
import { User, AuthState } from "../types/user";

export const useAuthStore = create<AuthState>((set)=>({
    user: null,
    isAuthenticated: false,
    setAuth: (user: User | null) => set({
        user,
        isAuthenticated: true
    }),
    logout: () => set({
    user: null,
    isAuthenticated: false,
    }),
}));
