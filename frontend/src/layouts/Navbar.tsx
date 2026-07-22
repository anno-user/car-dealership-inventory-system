import { useAuth } from "../features/auth/AuthContext";

export default function Navbar() {
    const { logout } = useAuth();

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

            <div className="flex items-center gap-5">
                <div className="text-right">
                    <p className="font-medium text-gray-900">
                        Admin
                    </p>

                    <p className="text-sm text-gray-500">
                        administrator
                    </p>
                </div>

                <button
                    onClick={logout}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100"
                >
                    Logout
                </button>
            </div>
        </header>
    );
}