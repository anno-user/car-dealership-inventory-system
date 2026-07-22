import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function DashboardLayout() {
    return (
        <div>
            <Navbar />

            <main style={{ padding: "24px" }}>
                <Outlet />
            </main>
        </div>
    );
}