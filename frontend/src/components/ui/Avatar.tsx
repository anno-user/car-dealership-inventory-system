type Props = {
    name: string;
};

export default function Avatar({ name }: Props) {
    const initials = name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black font-semibold text-white">
            {initials}
        </div>
    );
}