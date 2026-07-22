import { Car, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function QuickActions() {
    const navigate = useNavigate();

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold">
                Quick Actions
            </h2>

            <div className="flex gap-4">
                <button
                    onClick={() =>
                        navigate("/vehicles")
                    }
                    className="flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-white transition hover:bg-gray-800"
                >
                    <Plus size={18} />
                    Add Vehicle
                </button>

                <button
                    onClick={() =>
                        navigate("/vehicles")
                    }
                    className="flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 transition hover:bg-gray-100"
                >
                    <Car size={18} />
                    Manage Vehicles
                </button>
            </div>
        </div>
    );
}