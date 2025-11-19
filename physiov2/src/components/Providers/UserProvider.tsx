'use client';


import { FullUserWithRelations } from "@/db/User/handlers";
import { PropsWithChildren, createContext, startTransition, use, useContext, useEffect, useState } from "react";

type SafeUser = {
    id?: string;
    // username: string;
    name?: string | null;
    image?: string | null;
}

export type UserContextType = {
    user: FullUserWithRelations | null;
};

const init: UserContextType = {
    user: null,
};

const UserContext = createContext<UserContextType>(init);

interface UserContextProviderProps extends PropsWithChildren {
    initialUser?: FullUserWithRelations | null
}

export function UserContextProvider({ children, initialUser = init.user }: UserContextProviderProps) {
    const [user, setUser] = useState<FullUserWithRelations | null>(initialUser); 

    return (
        <UserContext.Provider value={{
            user
        }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUserContext() {
    return useContext(UserContext);
}