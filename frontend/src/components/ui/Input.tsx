import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
};

export default function Input({
    label,
    ...props
}: Props) {
    return (
        <div
            style={{
                marginBottom: "16px",
            }}
        >
            <label>{label}</label>

            <input
                {...props}
                style={{
                    width: "100%",
                    padding: "8px",
                }}
            />
        </div>
    );
}