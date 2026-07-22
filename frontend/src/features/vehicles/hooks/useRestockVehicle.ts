import { useMutation, useQueryClient } from "@tanstack/react-query";

import { restockVehicle } from "../api/vehicleApi";
import { notify } from "../../../utils/toast";

export const useRestockVehicle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            quantity,
        }: {
            id: number;
            quantity: number;
        }) =>
            restockVehicle(
                id,
                quantity,
            ),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["vehicles"],
            });

            notify.success(
                "Vehicle restocked successfully."
            );
        },

        onError: () => {
            notify.error(
                "Failed to restock vehicle."
            );
        },
    });
};