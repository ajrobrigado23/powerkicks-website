import { Link } from "react-router-dom";
import SlideUpText from "../../animations/SlideUpText.jsx";

export default function NewsCard({ story }) {
    const { title, category, description, img, day, month, year, slug } = story;
    const date = year && month && day ? new Date(year, month - 1, day) : null;

    return (
        <article>
            <img src={img} alt={story.imageAlt ?? ""} loading="eager" decoding="async"
                className="aspect-[3/2] w-full object-cover" />
            <div className="mt-4 flex flex-wrap justify-between gap-2 text-[clamp(0.625rem,2.4cqw,0.75rem)] font-semibold tracking-widest text-neutral-300 uppercase">
                <span>{category}</span>
                {date && (
                    <time dateTime={`${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`}>
                        {date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </time>
                )}
            </div>
            <h3 className="mt-4 text-[clamp(1.5rem,6cqw,2.25rem)] leading-[1.2] font-semibold">
                {title}
            </h3>
            <p className="mt-5 max-w-[55ch] text-[clamp(0.9375rem,3.5cqw,1.125rem)] leading-relaxed text-[#7F7F7F]">
                {description}
            </p>
            {slug && (
                <Link to={`/news/${slug}`} aria-label={`Read article: ${title}`}
                    className="mt-3 inline-flex min-h-11 items-center text-xs font-bold tracking-wide uppercase focus-visible:outline-offset-4">
                    <SlideUpText isArrowRight>Read article</SlideUpText>
                </Link>
            )}
        </article>
    );
}
