import type { ReactNode } from "react";

type Props = {
    title: string;
    action?: ReactNode;
};

export default function PageHeader({
    title,
    action,
}: Props) {
    return (
        <div className="mb-8 flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold text-gray-900">
                {title}
            </h1>
        
            <p className="mt-2 text-gray-500">
                Manage your dealership inventory.
            </p>
        </div>
        
        {action}
    </div>
    );
}