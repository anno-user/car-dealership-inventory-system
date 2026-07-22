import {
    LayoutDashboard,
    Car,
    Users,
    LogOut,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
    const location = useLocation();

    const menu = [
        {
            name: "Dashboard",
            path: "/",
            icon: LayoutDashboard,
        },
        {
            name: "Vehicles",
            path: "/vehicles",
            icon: Car,
        },
        {
            name: "Users",
            path: "/users",
            icon: Users,
        },
    ];

    return (
        <aside className="flex h-screen w-72 flex-col border-r border-gray-200 bg-white">
            <div className="border-b border-gray-200 px-8 py-8">
                <h1 className="text-2xl font-bold text-gray-900">
                    Dealership
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Inventory System
                </p>
            </div>

            <nav className="flex-1 space-y-2 p-5">
                {menu.map((item) => {
                    const Icon = item.icon;

                    const active =
                        location.pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                                active
                                    ? "bg-black text-white"
                                    : "text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                            <Icon size={18} />

                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-gray-200 p-5">
                <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-gray-700 transition hover:bg-gray-100">
                    <LogOut size={18} />

                    Logout
                </button>
            </div>
        </aside>
    );
}