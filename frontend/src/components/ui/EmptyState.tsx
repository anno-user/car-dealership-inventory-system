type Props = {
    title: string;
};

export default function EmptyState({
    title,
}: Props) {
    return (
        <div>
            <h3>{title}</h3>
        </div>
    );
}