import type { SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
    label: string;
};

export default function Select({
    label,
    children,
    className = "",
    ...props
}: Props) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
                {label}
            </label>

            <select
                {...props}
                className={`w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none transition focus:border-black ${className}`}
            >
                {children}
            </select>
        </div>
    );
}