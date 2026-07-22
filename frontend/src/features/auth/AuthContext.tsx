import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

import { AuthService } from "../../services/auth";

type AuthContextType = {
    accessToken: string | null;
    login: (access: string, refresh: string) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

type Props = {
    children: ReactNode;
};

export function AuthProvider({ children }: Props) {
    const [accessToken, setAccessToken] = useState<string | null>(
        AuthService.getAccessToken(),
    );

    const login = (access: string, refresh: string) => {
        AuthService.saveTokens(access, refresh);
        setAccessToken(access);
    };

    const logout = () => {
        AuthService.clearTokens();
        setAccessToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                accessToken,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider"
        );
    }

    return context;
}