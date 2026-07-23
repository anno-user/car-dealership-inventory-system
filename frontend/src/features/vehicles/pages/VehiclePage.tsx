import { useState } from "react";

import PageHeader from "../../../components/ui/PageHeader";
import Button from "../../../components/ui/Button";
import ConfirmModal from "../../../components/ui/ConfirmModal";

import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import VehicleTable from "../components/VehicleTable";
import VehicleModal from "../components/VehicleModal";
import RestockModal from "../components/RestockModal";

import { useVehicles } from "../hooks/useVehicles";
import { useVehicleFilters } from "../hooks/useVehicleFilters";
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

    // Search & Filters
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [stock, setStock] = useState("");
    const [sort, setSort] = useState("");

    // Modals
    const [showModal, setShowModal] = useState(false);
    const [editingVehicle, setEditingVehicle] =
        useState<Vehicle | null>(null);

    const [vehicleToDelete, setVehicleToDelete] =
        useState<Vehicle | null>(null);

    const [vehicleToRestock, setVehicleToRestock] =
        useState<Vehicle | null>(null);

    const filteredVehicles = useVehicleFilters({
        vehicles: data ?? [],
        search,
        category,
        stock,
        sort,
    });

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

    if (isLoading) {
        return <h2>Loading vehicles...</h2>;
    }

    if (error) {
        return <h2>Failed to load vehicles.</h2>;
    }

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

            <FilterBar
                category={category}
                stock={stock}
                sort={sort}
                onCategoryChange={setCategory}
                onStockChange={setStock}
                onSortChange={setSort}
                onReset={() => {
                    setSearch("");
                    setCategory("");
                    setStock("");
                    setSort("");
                }}
            />

            <VehicleTable
                vehicles={filteredVehicles}
                onEdit={(vehicle) => {
                    setEditingVehicle(vehicle);
                    setShowModal(true);
                }}
                onDelete={(id) => {
                    const vehicle = filteredVehicles.find(
                        (v) => v.id === id
                    );

                    if (vehicle) {
                        setVehicleToDelete(vehicle);
                    }
                }}
                onPurchase={(id) => {
                    purchaseVehicle.mutate(id);
                }}
                onRestock={(id) => {
                    const vehicle = filteredVehicles.find(
                        (v) => v.id === id
                    );

                    if (vehicle) {
                        setVehicleToRestock(vehicle);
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

            <ConfirmModal
                open={!!vehicleToDelete}
                title="Delete Vehicle"
                message={`Are you sure you want to delete "${vehicleToDelete?.make} ${vehicleToDelete?.model}"? This action cannot be undone.`}
                loading={deleteVehicle.isPending}
                onClose={() => setVehicleToDelete(null)}
                onConfirm={() => {
                    if (!vehicleToDelete) return;

                    deleteVehicle.mutate(vehicleToDelete.id, {
                        onSuccess: () => {
                            setVehicleToDelete(null);
                        },
                    });
                }}
            />

            <RestockModal
                open={!!vehicleToRestock}
                vehicleName={
                    vehicleToRestock
                        ? `${vehicleToRestock.make} ${vehicleToRestock.model}`
                        : ""
                }
                loading={restockVehicle.isPending}
                onClose={() => {
                    setVehicleToRestock(null);
                }}
                onSubmit={(quantity) => {
                    if (!vehicleToRestock) return;

                    restockVehicle.mutate(
                        {
                            id: vehicleToRestock.id,
                            quantity,
                        },
                        {
                            onSuccess: () => {
                                setVehicleToRestock(null);
                            },
                        }
                    );
                }}
            />
        </>
    );
}