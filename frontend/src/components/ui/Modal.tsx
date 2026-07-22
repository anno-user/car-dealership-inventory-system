import type { ReactNode } from "react";

type Props = {
    open: boolean;
    title: string;
    children: ReactNode;
    onClose: () => void;
};

export default function Modal({
    open,
    title,
    children,
    onClose,
}: Props) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-200 px-8 py-6">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900">
                            {title}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Fill in the vehicle information below.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-gray-500 transition hover:bg-gray-100 hover:text-black"
                    >
                        ×
                    </button>
                </div>

                {/* Body */}
                <div className="max-h-[75vh] overflow-y-auto p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}