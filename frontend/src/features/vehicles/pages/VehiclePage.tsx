import { useState } from "react";

import VehicleForm from "../components/VehicleForm";
import { useCreateVehicle } from "../hooks/useCreateVehicle";
import { useDeleteVehicle } from "../hooks/useDeleteVehicle";
import { useUpdateVehicle } from "../hooks/useUpdateVehicle";
import { useVehicles } from "../hooks/useVehicles";

import type { Vehicle } from "../types";
import { usePurchaseVehicle } from "../hooks/usePurchaseVehicle";
import { useRestockVehicle } from "../hooks/useRestockVehicle";

export default function VehiclePage() {
    const { data, isLoading, error } = useVehicles();

    const createVehicle = useCreateVehicle();
    const updateVehicle = useUpdateVehicle();
    const deleteVehicle = useDeleteVehicle();
    const purchaseVehicle = usePurchaseVehicle();
    const restockVehicle = useRestockVehicle();
    const [search, setSearch] = useState("");
    const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

    const filteredVehicles =
        data?.filter((vehicle) =>
            `${vehicle.make} ${vehicle.model}`
                .toLowerCase()
                .includes(search.toLowerCase())
        ) ?? [];

    if (isLoading) {
        return <h2>Loading vehicles...</h2>;
    }

    if (error) {
        return <h2>Failed to load vehicles.</h2>;
    }

    return (
        <div style={{ padding: 20 }}>
            <h1>Vehicles</h1>

            <VehicleForm
                initialData={
                    editingVehicle
                        ? {
                              make: editingVehicle.make,
                              model: editingVehicle.model,
                              category: editingVehicle.category,
                              price: editingVehicle.price,
                              quantity: editingVehicle.quantity,
                          }
                        : undefined
                }
                buttonText={
                    editingVehicle ? "Update Vehicle" : "Add Vehicle"
                }
                onSubmit={(data) => {
                    if (editingVehicle) {
                        updateVehicle.mutate(
                            {
                                id: editingVehicle.id,
                                data,
                            },
                            {
                                onSuccess: () => {
                                    setEditingVehicle(null);
                                },
                            }
                        );
                    } else {
                        createVehicle.mutate(data);
                    }
                }}
            />

            <input
                type="text"
                placeholder="Search by make or model..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: "8px",
                    marginBottom: "16px",
                    width: "300px",
                }}
            />

            <table
                border={1}
                cellPadding={10}
                style={{
                    borderCollapse: "collapse",
                    width: "100%",
                }}
            >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Make</th>
                        <th>Model</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredVehicles.map((vehicle) => (
                        <tr key={vehicle.id}>
                            <td>{vehicle.id}</td>
                            <td>{vehicle.make}</td>
                            <td>{vehicle.model}</td>
                            <td>{vehicle.category}</td>
                            <td>${vehicle.price}</td>
                            <td>{vehicle.quantity}</td>
                            <td>
                                <button
                                    onClick={() => setEditingVehicle(vehicle)}
                                >
                                    Edit
                                </button>
                                                
                                <button
                                    onClick={() => {
                                        if (window.confirm("Delete this vehicle?")) {
                                            deleteVehicle.mutate(vehicle.id);
                                        }
                                    }}
                                    style={{ marginLeft: 8 }}
                                >
                                    Delete
                                </button>
                                
                                <button
                                    onClick={() => purchaseVehicle.mutate(vehicle.id)}
                                    style={{ marginLeft: 8 }}
                                >
                                    Purchase
                                </button>
                                
                                <button
                                    onClick={() => {
                                        const quantity = Number(
                                            window.prompt("Quantity to restock:", "1")
                                        );
                                    
                                        if (quantity > 0) {
                                            restockVehicle.mutate({
                                                id: vehicle.id,
                                                quantity,
                                            });
                                        }
                                    }}
                                    style={{ marginLeft: 8 }}
                                >
                                    Restock
                                </button>
                            </td>
                        </tr>
                    ))}

                    {filteredVehicles.length === 0 && (
                        <tr>
                            <td
                                colSpan={7}
                                style={{
                                    textAlign: "center",
                                    padding: "20px",
                                }}
                            >
                                No vehicles found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}