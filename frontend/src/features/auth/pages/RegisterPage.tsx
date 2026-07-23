import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";

import AuthLayout from "../components/AuthLayout";
import AuthCard from "../components/AuthCard";


import { useRegister } from "../hooks/useRegister";

export default function RegisterPage() {
    const navigate = useNavigate();

    const registerMutation = useRegister();

    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        registerMutation.mutate(
            {
                first_name: form.first_name,
                last_name: form.last_name,
                email: form.email,
                password: form.password,
            },
            {
                onSuccess: () => {
                    navigate("/login");
                },
            }
        );
    };

    return (
        <AuthLayout>
            <AuthCard
                title="Create Account"
                subtitle="Create your dealership account"
            >
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >
                    <Input
                        label="First Name"
                        name="first_name"
                        value={form.first_name}
                        onChange={handleChange}
                    />

                    <Input
                        label="Last Name"
                        name="last_name"
                        value={form.last_name}
                        onChange={handleChange}
                    />

                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <Input
                        label="Confirm Password"
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                    />

                    <Button
                        type="submit"
                        loading={registerMutation.isPending}
                        className="w-full"
                    >
                        Create Account
                    </Button>
                </form>

                <div className="mt-8 border-t border-gray-200 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        Already have an account?
                    </p>

                    <Link
                        to="/login"
                        className="mt-2 inline-block font-medium text-black hover:underline"
                    >
                        Sign In
                    </Link>
                </div>
            </AuthCard>
        </AuthLayout>
    );
}