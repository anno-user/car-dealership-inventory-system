import { useMutation, useQueryClient } from "@tanstack/react-query";
import { purchaseVehicle } from "../api/vehicleApi";

export const usePurchaseVehicle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: purchaseVehicle,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["vehicles"],
            });
        },
    });
};