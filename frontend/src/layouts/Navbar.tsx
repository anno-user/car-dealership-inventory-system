import { useNavigate } from "react-router-dom";

import Avatar from "../components/ui/Avatar";
import { useAuth } from "../features/auth/AuthContext";
import { useCurrentUser } from "../features/auth/hooks/useCurrentUser";

export default function Navbar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const { data: user, isLoading } = useCurrentUser();

    const handleLogout = () => {
        logout();
        navigate("/login", {
            replace: true,
        });
    };

    return (
        <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-10">
            <div>
                <h2 className="text-2xl font-semibold text-gray-900">
                    Vehicle Management
                </h2>

                <p className="text-sm text-gray-500">
                    Manage your dealership inventory.
                </p>
            </div>

            <div className="flex items-center gap-6">
                {isLoading ? (
                    <p className="text-sm text-gray-500">
                        Loading...
                    </p>
                ) : user ? (
                    <div className="flex items-center gap-3">
                        <Avatar
                            name={`${user.first_name} ${user.last_name}`}
                        />

                        <div>
                            <p className="font-semibold text-gray-900">
                                {user.first_name} {user.last_name}
                            </p>

                            <p className="text-sm text-gray-500">
                                {user.role === "ADMIN"
                                    ? "Administrator"
                                    : "User"}
                            </p>
                        </div>
                    </div>
                ) : (
                    <p className="text-sm text-red-500">
                        User not found
                    </p>
                )}

                <button
                    onClick={handleLogout}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm transition hover:bg-gray-100"
                >
                    Logout
                </button>
            </div>
        </header>
    );
}