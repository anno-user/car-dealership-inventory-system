import type {
    HTMLAttributes,
    ReactNode,
} from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
};

export default function Card({
    children,
    className = "",
    ...props
}: Props) {
    return (
        <div
            {...props}
            className={`rounded-xl border border-gray-200 bg-white ${className}`}
        >
            {children}
        </div>
    );
}