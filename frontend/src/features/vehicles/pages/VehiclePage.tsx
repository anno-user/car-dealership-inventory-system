import { useState } from "react";

import PageHeader from "../../../components/ui/PageHeader";
import Button from "../../../components/ui/Button";

import SearchBar from "../components/SearchBar";
import VehicleTable from "../components/VehicleTable";
import VehicleModal from "../components/VehicleModal";

import { useVehicles } from "../hooks/useVehicles";
import { useCreateVehicle } from "../hooks/useCreateVehicle";
import { useUpdateVehicle } from "../hooks/useUpdateVehicle";
import { useDeleteVehicle } from "../hooks/useDeleteVehicle";
import { usePurchaseVehicle } from "../hooks/usePurchaseVehicle";
import { useRestockVehicle } from "../hooks/useRestockVehicle";

import type { Vehicle, VehiclePayload } from "../types";

export default function VehiclePage() {
    const { data, isLoading, error } = useVehicles();

    const createVehicle = useCreateVehicle();
    const updateVehicle = useUpdateVehicle();
    const deleteVehicle = useDeleteVehicle();
    const purchaseVehicle = usePurchaseVehicle();
    const restockVehicle = useRestockVehicle();

    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingVehicle, setEditingVehicle] =
        useState<Vehicle | null>(null);

    const filteredVehicles =
        data?.filter((vehicle) =>
            `${vehicle.make} ${vehicle.model}`
                .toLowerCase()
                .includes(search.toLowerCase())
        ) ?? [];

    const handleSubmit = (formData: VehiclePayload) => {
        if (editingVehicle) {
            updateVehicle.mutate(
                {
                    id: editingVehicle.id,
                    data: formData,
                },
                {
                    onSuccess: () => {
                        setEditingVehicle(null);
                        setShowModal(false);
                    },
                }
            );
        } else {
            createVehicle.mutate(formData, {
                onSuccess: () => {
                    setShowModal(false);
                },
            });
        }
    };

    if (isLoading) return <h2>Loading vehicles...</h2>;

    if (error) return <h2>Failed to load vehicles.</h2>;

    return (
        <>
            <PageHeader
                title="Vehicle Management"
                action={
                    <Button
                        onClick={() => {
                            setEditingVehicle(null);
                            setShowModal(true);
                        }}
                    >
                        + Add Vehicle
                    </Button>
                }
            />

            <SearchBar
                value={search}
                onChange={setSearch}
            />

            <VehicleTable
                vehicles={filteredVehicles}
                onEdit={(vehicle) => {
                    setEditingVehicle(vehicle);
                    setShowModal(true);
                }}
                onDelete={(id) => {
                    if (
                        window.confirm(
                            "Delete this vehicle?"
                        )
                    ) {
                        deleteVehicle.mutate(id);
                    }
                }}
                onPurchase={(id) => {
                    purchaseVehicle.mutate(id);
                }}
                onRestock={(id) => {
                    const quantity = Number(
                        window.prompt(
                            "Enter quantity:",
                            "1"
                        )
                    );

                    if (quantity > 0) {
                        restockVehicle.mutate({
                            id,
                            quantity,
                        });
                    }
                }}
            />

            <VehicleModal
                open={showModal}
                editingVehicle={editingVehicle}
                onClose={() => {
                    setShowModal(false);
                    setEditingVehicle(null);
                }}
                onSubmit={handleSubmit}
            />
        </>
    );
}