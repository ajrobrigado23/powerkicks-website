import { Star } from "lucide-react";

const themes = [
    "bg-[#EAE8DF] text-black",
    "bg-[#FBC352] text-black",
    "bg-[#000000] text-white",
];

export default function TestimonialCard({ testimonial, index }) {
    const { headline, quotes, name, title, img } = testimonial;
    const themeIndex = index % themes.length;
    const secondaryColor = themeIndex === 2 ? "text-[#BDBDBD]" : "text-[#333333]";

    return (
        <article className={`flex min-w-0 snap-start flex-col p-[clamp(1.25rem,2.6vw,3.5rem)] ${themes[themeIndex]}`}>
            <div role="img" aria-label="5 out of 5 stars" className="flex mt-2 gap-1 text-[#B91C1C]">
                {Array.from({ length: 5 }, (_, i) => <Star key={i} size={16} fill="currentColor" aria-hidden="true" />)}
            </div>
            <h3 className="mt-7 font-bold">{headline}</h3>
            <blockquote className={`mt-3 text-[clamp(0.95rem,1.15vw,1.125rem)] leading-snug tablet:mb-6 ${secondaryColor}`}>
                "{quotes}"
            </blockquote>
            <footer className="mt-auto flex items-center gap-3 pt-8">
                <img src={img} alt="" className="size-[clamp(2.75rem,3.6vw,4rem)] shrink-0 self-end rounded-full object-cover" />
                <div>
                    <p className="text-sm leading-tight font-bold">{name}</p>
                    <p className={`mt-1 text-xs font-medium text-[#7F7F7F] leading-snug ${secondaryColor}`}>{title}</p>
                </div>
            </footer>
        </article>
    );
}
