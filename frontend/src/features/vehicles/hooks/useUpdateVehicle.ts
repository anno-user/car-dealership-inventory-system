import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateVehicle } from "../api/vehicleApi";
import { notify } from "../../../utils/toast";
import type { VehiclePayload } from "../types";

export const useUpdateVehicle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: VehiclePayload;
        }) => updateVehicle(id, data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["vehicles"],
            });

            notify.success(
                "Vehicle updated successfully."
            );
        },

        onError: () => {
            notify.error(
                "Failed to update vehicle."
            );
        },
    });
};