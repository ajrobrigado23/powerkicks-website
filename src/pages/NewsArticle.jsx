import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import NewsArticleNavbar from "../components/layout/NewsArticleNavbar.jsx";
import { newsItems } from "../data/news.js";

const dateFormat = new Intl.DateTimeFormat("en-PH", { dateStyle: "long", timeZone: "UTC" });

function ArticlePhoto({ photo }) {
    return (
        <figure>
            <img
                className="h-auto w-full"
                src={photo.img}
                alt={photo.imageAlt ?? ""}
                loading="lazy"
                decoding="async"
            />
            {photo.caption && <figcaption className="mt-2 text-sm text-neutral-600">{photo.caption}</figcaption>}
        </figure>
    );
}

function Article({ story, nextStory }) {
    const { year, month, day } = story;
    const date = year && month && day
        ? [year, String(month).padStart(2, "0"), String(day).padStart(2, "0")].join("-")
        : null;

    return (
        <article className="bg-[#EAE8DF] pb-[clamp(2rem,5vw,5rem)] text-black">
            <header className="relative isolate flex min-h-[clamp(25rem,110vw,36rem)] items-end bg-neutral-900 px-page-gutter pt-36 pb-[clamp(1.75rem,4vw,4rem)] text-white tablet:min-h-[clamp(26rem,41vw,42rem)]">
                {story.img && (
                    <img
                        className="absolute inset-0 -z-20 size-full object-cover"
                        style={{ objectPosition: story.heroPosition ?? "50% 35%" }}
                        src={story.img}
                        alt={story.imageAlt ?? ""}
                        fetchPriority="high"
                        decoding="async"
                    />
                )}
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/40 to-transparent" />
                <h1 className="max-w-[24ch] text-[clamp(2.125rem,9vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-pretty tablet:w-2/3 tablet:text-[clamp(3rem,4.7vw,5.5rem)]">
                    {story.title}
                </h1>
            </header>

            <div className="px-page-gutter">
                <div className="grid gap-y-6 py-[clamp(2rem,5vw,5rem)] tablet:grid-cols-2 tablet:gap-x-8 tablet:gap-y-14">
                    <div>
                        <h2 className="max-w-[16ch] text-[clamp(2rem,4vw,4rem)] leading-[1.04] font-medium tracking-[-0.045em]">
                            {story.content?.[0]?.heading || story.category}
                        </h2>
                        {story.content?.[0]?.heading && <p className="mt-3 text-sm font-medium">{story.category}</p>}
                    </div>
                    <div className="max-w-[58ch] space-y-5 text-[clamp(1rem,1.35vw,1.125rem)] leading-relaxed">
                        {date && (
                            <time className="block text-xs font-semibold tracking-wider text-[#A61B1B] uppercase" dateTime={date}>
                                {dateFormat.format(new Date(date))}
                            </time>
                        )}
                        {story.description && <p>{story.description}</p>}
                        {story.content?.map((section, index) => (
                            <div key={section.id ?? index} className="space-y-2">
                                {index > 0 && section.heading && <h3 className="text-xl font-semibold leading-tight">{section.heading}</h3>}
                                {section.text && <p>{section.text}</p>}
                                {section.img && <ArticlePhoto photo={section} />}
                            </div>
                        ))}
                    </div>
                    {story.img && <div className="tablet:col-span-full"><ArticlePhoto photo={story} /></div>}
                </div>
                {nextStory && (
                    <Link to={`/news/${nextStory.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 border-y border-black py-6 focus-visible:outline-offset-4 tablet:grid-cols-12 tablet:gap-x-6">
                        <span className="col-span-full text-xs font-semibold uppercase tracking-wider tablet:col-span-4">Next story</span>
                        <span className="tablet:col-span-7">
                            <span className="block text-xs font-semibold uppercase tracking-wider text-[#A61B1B]">{nextStory.category}</span>
                            <span className="mt-1 block text-[clamp(1.5rem,3vw,3rem)] leading-tight font-semibold tracking-tight group-hover:underline">{nextStory.title}</span>
                        </span>
                        <ArrowRight aria-hidden="true" className="justify-self-end" />
                    </Link>
                )}
            </div>
        </article>
    );
}

export default function NewsArticle() {
    const { slug } = useParams();
    const index = newsItems.findIndex((item) => item.slug === slug);
    const story = newsItems[index];
    const nextStory = newsItems.length > 1 ? newsItems[(index + 1) % newsItems.length] : null;

    return (
        <>
            <NewsArticleNavbar />
            <main>
                {story ? <Article story={story} nextStory={nextStory} /> : (
                    <div className="space-y-4 border-t px-page-gutter py-6">
                        <h1 className="text-4xl font-semibold">Article not found</h1>
                        <Link className="underline underline-offset-4" to="/news">Browse all news</Link>
                    </div>
                )}
            </main>
        </>
    );
}
