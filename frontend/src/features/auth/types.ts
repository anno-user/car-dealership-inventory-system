export interface LoginRequest {
    email: string;
    password: string;
}

export interface User {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    role: string;
}

export interface LoginResponse {
    access: string;
    refresh: string;
    user: User;
}

export interface RegisterRequest {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
}