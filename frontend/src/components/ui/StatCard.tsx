type Props = {
    title: string;
    value: number | string;
};

export default function StatCard({
    title,
    value,
}: Props) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
                {title}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
                {value}
            </h2>
        </div>
    );
}