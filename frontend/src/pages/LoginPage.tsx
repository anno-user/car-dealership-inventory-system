import { FormEvent, useState } from "react";

import { useLogin } from "../features/auth/hooks/useLogin";
import { useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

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

                maxWidth: "400px",

                margin: "100px auto",

            }}

        >

            <h1>Login</h1>

            <Card>

                <form onSubmit={handleSubmit}>

                    <Input

                        label="Email"

                        type="email"

                        value={email}

                        onChange={(e) =>

                            setEmail(e.target.value)

                        }

                    />

                    <Input

                        label="Password"

                        type="password"

                        value={password}

                        onChange={(e) =>

                            setPassword(e.target.value)

                        }

                    />

                    <Button

                        type="submit"

                        loading={loginMutation.isPending}

                    >

                        Sign In

                    </Button>

                </form>

            </Card>

        </div>

    );

}