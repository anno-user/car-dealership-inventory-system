import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createVehicle } from "../api/vehicleApi";
import { notify } from "../../../utils/toast";

export const useCreateVehicle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createVehicle,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["vehicles"],
            });

            notify.success(
                "Vehicle added successfully."
            );
        },

        onError: () => {
            notify.error(
                "Failed to add vehicle."
            );
        },
    });
};