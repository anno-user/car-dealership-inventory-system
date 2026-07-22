import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

import { AuthService } from "../../services/auth";

type Props = {
    children: ReactNode;
};

export default function ProtectedRoute({
    children,
}: Props) {
    if (!AuthService.isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }

    return children;
}