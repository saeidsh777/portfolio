import Image from 'next/image';

interface SkillBoxProps {
    src: string;
    title: string;
    subtitle: string;
    tags: string[];
}

export default function SkillBox({
    src,
    title,
    subtitle,
    tags,
}: SkillBoxProps) {
    return (
        <div className="bg-white rounded-2xl p-5 inset-shadow-sm border border-zinc-100">
            <div className="flex items-start gap-4">
                <div className="relative size-14 shrink-0 flex items-center justify-center ">
                    <Image
                        src={src}
                        alt={title}
                        width={56}
                        height={56}
                        className="size-full "
                    />
                </div>

                <div className="flex-1 min-w-0 space-y-3">
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-zinc-900 tracking-tight">
                            {title}
                        </span>
                        <span className="text-xs text-zinc-500 font-normal">
                            {subtitle}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                        {tags.map(tag => (
                            <span
                                key={tag}
                                className="inline-block text-[11px] font-medium bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded-full px-2.5 py-0.5 transition-colors"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
