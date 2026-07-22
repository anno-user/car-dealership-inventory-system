import VehicleActions from "./VehicleActions";
import type { Vehicle } from "../types";

type Props = {
    vehicles: Vehicle[];
    onEdit: (vehicle: Vehicle) => void;
    onDelete: (id: number) => void;
    onPurchase: (id: number) => void;
    onRestock: (id: number) => void;
};

export default function VehicleTable({
    vehicles,
    onEdit,
    onDelete,
    onPurchase,
    onRestock,
}: Props) {
    return (
        <div className="overflow-hidden rounded-xl bg-white shadow">
            <table className="min-w-full">
                <thead className="bg-slate-100">
                    <tr>
                        <th className="px-6 py-4 text-left">ID</th>
                        <th className="px-6 py-4 text-left">Make</th>
                        <th className="px-6 py-4 text-left">Model</th>
                        <th className="px-6 py-4 text-left">
                            Category
                        </th>
                        <th className="px-6 py-4 text-left">Price</th>
                        <th className="px-6 py-4 text-left">
                            Quantity
                        </th>
                        <th className="px-6 py-4 text-left">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {vehicles.map((vehicle) => (
                        <tr
                            key={vehicle.id}
                            className="border-t hover:bg-slate-50"
                        >
                            <td className="px-6 py-4">
                                {vehicle.id}
                            </td>

                            <td className="px-6 py-4 font-medium">
                                {vehicle.make}
                            </td>

                            <td className="px-6 py-4">
                                {vehicle.model}
                            </td>

                            <td className="px-6 py-4">
                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                                    {vehicle.category}
                                </span>
                            </td>

                            <td className="px-6 py-4">
                                ₹
                                {Number(
                                    vehicle.price
                                ).toLocaleString()}
                            </td>

                            <td className="px-6 py-4">
                                <div>
                                    <p className="font-medium">
                                        {vehicle.quantity}
                                    </p>
                                                            
                                    <p className="text-xs text-gray-500">
                                        {vehicle.quantity <= 3
                                            ? "Low Stock"
                                            : "In Stock"}
                                    </p>
                                </div>
                            </td>

                            <td className="px-6 py-4">
                                <VehicleActions
                                    vehicle={vehicle}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                    onPurchase={onPurchase}
                                    onRestock={onRestock}
                                />
                            </td>
                        </tr>
                    ))}

                    {vehicles.length === 0 && (
                        <tr>
                            <td
                                colSpan={7}
                                className="py-8 text-center text-gray-500"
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