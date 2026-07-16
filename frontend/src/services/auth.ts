import api from "@/lib/api";

import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    User,
} from "@/types/auth";

export async function login(
    data: LoginRequest
): Promise<LoginResponse> {

    const response = await api.post(
        "/auth/login",
        data
    );

    return response.data;
}

export async function register(
    data: RegisterRequest
): Promise<User> {

    const response = await api.post(
        "/auth/register",
        data
    );

    return response.data;
}

export async function getCurrentUser(): Promise<User> {

    const response = await api.get(
        "/users/me"
    );

    return response.data;
}