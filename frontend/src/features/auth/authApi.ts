import api from "../../services/api";
import type {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
} from "../auth/types";

export const login = async (
    credentials: LoginRequest,
): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(
        "/auth/login/",
        credentials,
    );

    return  response.data;
};

export const register = async (
    data: RegisterRequest,
) => {
    const response = await api.post(
        "/auth/register/",
        data,
    );

    return response.data;
};

export const getCurrentUser = async () => {
    const response = await api.get("/auth/me/");

    return response.data;
};