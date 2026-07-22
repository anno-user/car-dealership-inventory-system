import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteVehicle } from "../api/vehicleApi";
import { notify } from "../../../utils/toast";

export const useDeleteVehicle = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteVehicle,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["vehicles"],
            });

            notify.success(
                "Vehicle deleted successfully."
            );
        },

        onError: () => {
            notify.error(
                "Failed to delete vehicle."
            );
        },
    });
};