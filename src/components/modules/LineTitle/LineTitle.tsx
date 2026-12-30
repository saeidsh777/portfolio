export default function LineTitle({
    title,
    id,
}: {
    title: string;
    id?: string;
}) {
    return (
        <div className="relative my-20 max-w-3xl mx-auto" id={id}>
            <div className="h-px bg-zinc-200 relative after:absolute after:content[' '] after:size-1.5 after:bg-green after:rounded-full after:top-[-2.5px] before:absolute before:content[' '] before:size-1.5 before:bg-green before:rounded-full before:top-[-2.5px] before:inset-e-0"></div>
            <div className="absolute -top-3.5 bg-background px-2 inset-s-1/2 -translate-x-1/2 font-bold text-xl">
                {title}
            </div>
        </div>
    );
}
