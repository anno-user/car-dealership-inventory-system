import { FormEvent, useState } from "react";

import { useLogin } from "../features/auth/hooks/useLogin";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
    const navigate = useNavigate();
    const loginMutation = useLogin();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();

        loginMutation.mutate(
            {
                email,
                password,
            },
            {
                onSuccess: () => {
                    navigate("/");
                },
            }
        );
    };

    return (
        <div
            style={{
                width: "350px",
                margin: "100px auto",
            }}
        >
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "16px" }}>
                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "8px",
                        }}
                    />
                </div>

                <div style={{ marginBottom: "16px" }}>
                    <label>Password</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "8px",
                        }}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loginMutation.isPending}
                >
                    {loginMutation.isPending
                        ? "Signing In..."
                        : "Sign In"}
                </button>

                {loginMutation.isError && (
                    <p style={{ color: "red" }}>
                        Login failed.
                    </p>
                )}
            </form>
        </div>
    );
}