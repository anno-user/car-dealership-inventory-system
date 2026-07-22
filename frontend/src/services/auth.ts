const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

export const AuthService = {
    getAccessToken(): string | null {
        return localStorage.getItem(ACCESS_TOKEN_KEY);
    },

    getRefreshToken(): string | null {
        return localStorage.getItem(REFRESH_TOKEN_KEY);
    },

    saveTokens(
        access: string,
        refresh: string,
    ) {
        localStorage.setItem(
            ACCESS_TOKEN_KEY,
            access,
        );

        localStorage.setItem(
            REFRESH_TOKEN_KEY,
            refresh,
        );
    },

    clearTokens() {
        localStorage.removeItem(
            ACCESS_TOKEN_KEY,
        );

        localStorage.removeItem(
            REFRESH_TOKEN_KEY,
        );
    },

    isAuthenticated() {
        return !!this.getAccessToken();
    },
};