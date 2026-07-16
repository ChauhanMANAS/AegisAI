import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";

import {
    login as loginService,
    register as registerService,
    getCurrentUser,
} from "@/services/auth";

import type {
    LoginRequest,
    RegisterRequest,
    User,
} from "@/types/auth";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    isAuthenticated: boolean;

    login(data: LoginRequest): Promise<void>;

    register(data: RegisterRequest): Promise<void>;

    logout(): void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
    children,
}: {
    children: ReactNode;
}) {

    const [user, setUser] = useState<User | null>(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        initialize();
    }, []);

    async function initialize() {

        const token = localStorage.getItem("access_token");

        if (!token) {
            setLoading(false);
            return;
        }

        try {

            const me = await getCurrentUser();

            setUser(me);

        } catch {

            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");

        }

        setLoading(false);

    }

    async function login(data: LoginRequest) {
    try {
        const response = await loginService(data);

        localStorage.setItem(
            "access_token",
            response.access_token
        );

        localStorage.setItem(
            "refresh_token",
            response.refresh_token
        );

        const me = await getCurrentUser();

        setUser(me);

    } catch (error) {
        throw error;
    }
}

    async function register(data: RegisterRequest) {
        try {
            await registerService(data);

            await login({
                email: data.email,
                password: data.password,
            });

        } catch (error) {
            throw error;
        }
    }

    function logout() {

        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        setUser(null);

    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: user !== null,
                login,
                register,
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
            "useAuth must be used inside AuthProvider"
        );

    }

    return context;

}