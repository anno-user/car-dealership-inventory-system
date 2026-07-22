import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import LoginPage from "../pages/LoginPage";
import ProtectedRoute from "../features/auth/ProtectedRoute";
import VehiclePage from "../features/vehicles/pages/VehiclePage";
export const router = createBrowserRouter([
    {
        element: <AuthLayout />,
        children: [
            {
                path: "/login",
                element: <LoginPage />,
            },
        ],
    },
    {
        element:(
            <ProtectedRoute>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: "/",
                element: <DashboardPage />,
            },
            {

              path: "/vehicles",

              element: <VehiclePage />,

            }
        ],
    },
]);