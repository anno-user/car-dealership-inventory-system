import type {
    ButtonHTMLAttributes,
    ReactNode,
} from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "danger";
    children: ReactNode;
};

export default function Button({
    variant = "primary",
    className = "",
    children,
    ...props
}: Props) {
    const styles = {
        primary:
            "bg-black text-white hover:bg-gray-800",
        secondary:
            "border border-gray-300 bg-white text-gray-900 hover:bg-gray-100",
        danger:
            "border border-red-300 bg-white text-red-600 hover:bg-red-50",
    };

    return (
        <button
            {...props}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${styles[variant]} ${className}`}
        >
            {children}
        </button>
    );
}