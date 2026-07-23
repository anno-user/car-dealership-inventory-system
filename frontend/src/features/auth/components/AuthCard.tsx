import type { ReactNode } from "react";

import Card from "../../../components/ui/Card";

type Props = {
    title: string;
    subtitle: string;
    children: ReactNode;
};

export default function AuthCard({
    title,
    subtitle,
    children,
}: Props) {
    return (
        <Card className="rounded-2xl p-10 shadow-xl">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">
                    {title}
                </h2>

                <p className="mt-2 text-gray-500">
                    {subtitle}
                </p>
            </div>

            {children}
        </Card>
    );
}