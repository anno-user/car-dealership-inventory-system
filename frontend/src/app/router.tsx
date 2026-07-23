import { createBrowserRouter } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import LoginPage from "../features/auth/pages/LoginPage";
import ProtectedRoute from "../features/auth/ProtectedRoute";
import VehiclePage from "../features/vehicles/pages/VehiclePage";
import RegisterPage from "../features/auth/pages/RegisterPage";
export const router = createBrowserRouter([
    {
        element: <AuthLayout />,
        children: [
            {
                path: "/login",
                element: <LoginPage />,
            },
            {

            path: "/register",

            element: <RegisterPage />,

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