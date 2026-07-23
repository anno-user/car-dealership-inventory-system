import { useMutation } from "@tanstack/react-query";

import { register } from "../authApi";

export function useRegister() {
    return useMutation({
        mutationFn: register,
    });
}