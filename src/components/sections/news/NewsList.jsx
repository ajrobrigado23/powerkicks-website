import { Link } from "react-router-dom";

export default function NewsList({ stories }) {
    return (
        <ul aria-label="More journal stories" className="mt-8 divide-y divide-white/25 border-y border-white/25">
            {stories.map(({ id, category, title, slug }) => (
                <li key={id} className="py-5">
                    <p className="text-[clamp(0.625rem,2.4cqw,0.75rem)] font-semibold tracking-widest text-neutral-300 uppercase">
                        {category}
                    </p>
                    <h3 className="mt-1 text-[clamp(1.125rem,4.5cqw,1.5rem)] leading-tight font-semibold">
                        {slug ? (
                            <Link to={`/news/${slug}`} className="hover:underline focus-visible:outline-offset-4">
                                {title}
                            </Link>
                        ) : title}
                    </h3>
                </li>
            ))}
        </ul>
    );
}
