"use client";
import {createContext, useState, ReactNode, useMemo, SetStateAction, Dispatch} from "react";

interface GlobalProviderProps {
    children: ReactNode;
}
interface GlobalContextType {
  theme: string;
  setTheme: Dispatch<SetStateAction<string>>;
}

export const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export default function GlobalProvider({children}:GlobalProviderProps){
    const[theme, setTheme] = useState("");
    const value = useMemo(()=>({
       theme, setTheme
    }), [theme]);
    return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>

}