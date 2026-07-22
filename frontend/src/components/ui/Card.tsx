import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
};

export default function Card({
    children,
}: Props) {
    return (
        <div className="rounded-xl bg-white p-6 shadow">
            {children}
        </div>
    );
}