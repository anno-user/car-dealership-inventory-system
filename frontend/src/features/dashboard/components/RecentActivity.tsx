import type { Vehicle } from "../../vehicles/types";

type Props = {
    vehicles: Vehicle[];
};

export default function RecentVehicles({
    vehicles,
}: Props) {
    const recent = [...vehicles]
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold">
                Recently Added
            </h2>

            <div className="space-y-4">
                {recent.map((vehicle) => (
                    <div
                        key={vehicle.id}
                        className="flex items-center justify-between border-b border-gray-100 pb-3"
                    >
                        <div>
                            <p className="font-medium">
                                {vehicle.make} {vehicle.model}
                            </p>

                            <p className="text-sm text-gray-500">
                                {vehicle.category}
                            </p>
                        </div>

                        <span className="text-sm text-gray-500">
                            ₹{vehicle.price}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}