import DashboardStats from "../components/DashboardStats";
import QuickActions from "../components/QuickActions";
import RecentVehicles from "../components/RecentActivity";

import { useVehicles } from "../../vehicles/hooks/useVehicles";
import { useCurrentUser } from "../../auth/hooks/useCurrentUser";

export default function DashboardPage() {
    const { data: vehicles = [], isLoading } =
        useVehicles();

    const { data: user } =
        useCurrentUser();

    if (isLoading) {
        return <h2>Loading dashboard...</h2>;
    }

    return (
        <div className="space-y-8 p-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Welcome back,
                    {" "}
                    {user?.first_name}
                    👋
                </h1>

                <p className="mt-2 text-gray-500">
                    Here's what's happening with your dealership today.
                </p>
            </div>

            <DashboardStats
                vehicles={vehicles}
            />

            <QuickActions />

            <RecentVehicles
                vehicles={vehicles}
            />
        </div>
    );
}