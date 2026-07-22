import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { login as loginApi } from "../authApi";
import { useAuth } from "../AuthContext";


export function useLogin() {
    const { login } = useAuth();

    return useMutation({
        mutationFn: loginApi,

        onSuccess: (data) => {
            login(data.access, data.refresh);
        },
    });
}