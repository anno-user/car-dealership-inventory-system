import { useMutation, useQueryClient } from "@tanstack/react-query";
import { restockVehicle } from "../api/vehicleApi";

export const useRestockVehicle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            quantity,
        }: {
            id: number;
            quantity: number;
        }) => restockVehicle(id, quantity),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["vehicles"],
            });
        },
    });
};