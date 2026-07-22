import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
};

export default function Card({
    children,
}: Props) {
    return (
        <div
            style={{
                padding: "24px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                background: "white",
            }}
        >
            {children}
        </div>
    );
}