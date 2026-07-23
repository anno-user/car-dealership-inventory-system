import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

import AuthLayout from "../components/AuthLayout";
import AuthCard from "../components/AuthCard";

import { useLogin } from "../hooks/useLogin";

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
        <AuthLayout>
            <AuthCard
                title="Welcome Back"
                subtitle="Sign in to continue"
            >
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                    />

                    <Button
                        type="submit"
                        loading={loginMutation.isPending}
                        className="w-full"
                    >
                        Sign In
                    </Button>
                </form>

                <div className="mt-8 border-t border-gray-200 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        Don't have an account?
                    </p>

                    <Link
                        to="/register"
                        className="mt-2 inline-block font-medium text-black transition hover:underline"
                    >
                        Create Account
                    </Link>
                </div>
            </AuthCard>
        </AuthLayout>
    );
}