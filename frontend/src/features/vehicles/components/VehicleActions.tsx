import {
    Pencil,
    ShoppingCart,
    PackagePlus,
    Trash2,
} from "lucide-react";

import type { Vehicle } from "../types";
import { useCurrentUser } from "../../auth/hooks/useCurrentUser";
type Props = {
    vehicle: Vehicle;
    onEdit: (vehicle: Vehicle) => void;
    onDelete: (id: number) => void;
    onPurchase: (id: number) => void;
    onRestock: (id: number) => void;
};

export default function VehicleActions({
    vehicle,
    onEdit,
    onDelete,
    onPurchase,
    onRestock,
}: Props) {
    const iconStyle =
        "rounded-lg p-2 transition hover:bg-gray-100";
    const { data: user } = useCurrentUser();
    const isAdmin = user?.role === "ADMIN";

    return (
        <div className="flex gap-2">
            <button
                className={iconStyle}
                onClick={() => onEdit(vehicle)}
                title="Edit"
            >
                <Pencil size={18} />
            </button>

            <button
                className={iconStyle}
                onClick={() => onPurchase(vehicle.id)}
                title="Purchase"
            >
                <ShoppingCart size={18} />
            </button>

            {isAdmin && (

                <button

                    className={iconStyle}

                    onClick={() => onRestock(vehicle.id)}

                    title="Restock"

                >
                
                    <PackagePlus size={18} />

                </button>

            )}

            {isAdmin && (

                <button
                        
                    className={`${iconStyle} text-red-600 hover:bg-red-50`}
                        
                    onClick={() => onDelete(vehicle.id)}
                        
                    title="Delete"
                        
                >
                
                    <Trash2 size={18} />
                        
                </button>
            
            )}
        </div>
    );
}