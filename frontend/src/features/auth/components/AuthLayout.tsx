import type { ReactNode } from "react";
import { CarFront, CheckCircle2 } from "lucide-react";

type Props = {
    children: ReactNode;
};

export default function AuthLayout({
    children,
}: Props) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">

            <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-between gap-20 px-8">

                {/* Left Side */}

                <div className="hidden flex-1 lg:block">

                    <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-black text-white shadow-lg">
                        <CarFront size={40} />
                    </div>

                    <h1 className="text-5xl font-bold leading-tight text-gray-900">
                        Dealership
                        <br />
                        Inventory
                    </h1>

                    <p className="mt-6 max-w-md text-lg leading-8 text-gray-600">
                        Manage vehicles, purchases and inventory
                        from one clean dashboard.
                    </p>

                    <div className="mt-12 space-y-5">

                        <Feature text="Vehicle Management" />

                        <Feature text="Purchase Tracking" />

                        <Feature text="Role Based Access" />

                    </div>

                </div>

                {/* Right Side */}

                <div className="w-full max-w-md">

                    {children}

                </div>

            </div>

        </div>
    );
}

function Feature({
    text,
}: {
    text: string;
}) {
    return (
        <div className="flex items-center gap-3 text-gray-700">

            <CheckCircle2
                size={20}
                className="text-black"
            />

            <span>{text}</span>

        </div>
    );
}