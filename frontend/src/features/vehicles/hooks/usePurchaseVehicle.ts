import { useMutation, useQueryClient } from "@tanstack/react-query";

import { purchaseVehicle } from "../api/vehicleApi";
import { notify } from "../../../utils/toast";

export const usePurchaseVehicle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: purchaseVehicle,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["vehicles"],
            });

            notify.success(
                "Vehicle purchased successfully."
            );
        },

        onError: () => {
            notify.error(
                "Failed to purchase vehicle."
            );
        },
    });
};