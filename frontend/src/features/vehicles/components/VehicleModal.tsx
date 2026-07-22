import Modal from "../../../components/ui/Modal";
import VehicleForm from "./VehicleForm";

import type {
    Vehicle,
    VehiclePayload,
} from "../types";

type Props = {
    open: boolean;
    editingVehicle: Vehicle | null;
    onClose: () => void;
    onSubmit: (data: VehiclePayload) => void;
};

export default function VehicleModal({
    open,
    editingVehicle,
    onClose,
    onSubmit,
}: Props) {
    return (
        <Modal
            open={open}
            title={
                editingVehicle
                    ? "Edit Vehicle"
                    : "Add Vehicle"
            }
            onClose={onClose}
        >
            <VehicleForm
                initialData={
                    editingVehicle
                        ? {
                              make: editingVehicle.make,
                              model: editingVehicle.model,
                              category:
                                  editingVehicle.category,
                              price: editingVehicle.price,
                              quantity:
                                  editingVehicle.quantity,
                          }
                        : undefined
                }
                buttonText={
                    editingVehicle
                        ? "Update Vehicle"
                        : "Save Vehicle"
                }
                onSubmit={onSubmit}
            />
        </Modal>
    );
}