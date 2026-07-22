import StatCard from "../../../components/ui/StatCard";
import type { Vehicle } from "../../vehicles/types";

type Props = {
    vehicles: Vehicle[];
};

export default function DashboardStats({
    vehicles,
}: Props) {
    const totalVehicles = vehicles.length;

    const inStock = vehicles.filter(
        (vehicle) => vehicle.quantity > 5
    ).length;

    const lowStock = vehicles.filter(
        (vehicle) => vehicle.quantity <= 5
    ).length;

    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <StatCard
                title="Total Vehicles"
                value={totalVehicles}
            />

            <StatCard
                title="In Stock"
                value={inStock}
            />

            <StatCard
                title="Low Stock"
                value={lowStock}
            />
        </div>
    );
}