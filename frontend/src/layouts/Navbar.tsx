import { useNavigate } from "react-router-dom";

import { useAuth } from "../features/auth/AuthContext";

export default function Navbar() {
    const navigate = useNavigate();

    const { logout } = useAuth();

    function handleLogout() {
        logout();

        navigate("/login");
    }

    return (
        <header
            style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "16px",
                background: "#1e293b",
                color: "white",
            }}
        >
            <h3>Car Dealership Inventory</h3>

            <button onClick={handleLogout}>
                Logout
            </button>
        </header>
    );
}