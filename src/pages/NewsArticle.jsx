import { Link, useParams } from "react-router-dom";
import NewsArticleNavbar from "../components/layout/NewsArticleNavbar.jsx";
import editorialPortrait from "../assets/images/togashi.webp";
import { newsItems } from "../data/news.js";

const monthFormat = new Intl.DateTimeFormat("en-PH", { month: "short", timeZone: "UTC" });

const eventDateFormat = new Intl.DateTimeFormat("en-PH", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

const readingColumn = "space-y-5 text-[clamp(1rem,1.35vw,1.125rem)] leading-relaxed tablet:col-start-2 tablet:max-w-[46ch]";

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

function Article({ story }) {
    const { year, month, day } = story;
    const date = year && month && day
        ? [year, String(month).padStart(2, "0"), String(day).padStart(2, "0")].join("-")
        : null;

    return (
        <article className="bg-[#EAE8DF] text-black">
            <header className="relative isolate flex min-h-[clamp(29.5rem,110vw_+_4.5rem,40.5rem)] items-end bg-neutral-900 px-page-gutter pt-52 pb-[clamp(1.75rem,4vw,4rem)] text-white tablet:min-h-[clamp(30.5rem,41vw_+_4.5rem,46.5rem)]">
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
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/40 via-35% to-transparent to-75%" />
                <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-64 bg-linear-to-b from-black/75 via-black/45 to-transparent" />
                {date && (
                    <time
                        dateTime={date}
                        className="absolute top-20 right-page-gutter flex items-start gap-2 font-medium [text-shadow:0_1px_6px_rgb(0_0_0/0.5)]"
                    >
                        <span className="text-[clamp(4rem,9vw,9rem)] leading-[0.85] tracking-[-0.06em]">{day}</span>
                        <span className="mt-1 text-xs font-semibold tracking-wider uppercase tablet:mt-2 tablet:text-sm">
                            {monthFormat.format(new Date(date))}
                        </span>
                    </time>
                )}
                <div className="flex w-full flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-8">
                    <h1 className="max-w-[24ch] text-[clamp(1.6875rem,7.4vw,2.7rem)] leading-[1.02] font-medium tablet:text-[clamp(2.5rem,3.8vw,4.5rem)]">
                        {story.title}
                    </h1>
                    <div className="shrink-0 text-right text-xs leading-snug tablet:text-sm">
                        <p className="font-semibold tracking-wider">POWERKICKS JOURNAL</p>
                        <p className="mt-1">{story.category}</p>
                    </div>
                </div>
            </header>

            <div className="px-page-gutter">
                <div className="grid gap-y-6 py-[clamp(2rem,5vw,5rem)] tablet:grid-cols-[3fr_2fr] tablet:gap-x-8 tablet:gap-y-14">
                    <div className="flex flex-col justify-between gap-6">
                        <div>
                            <h2 className="max-w-[16ch] text-[clamp(2rem,4vw,4rem)] leading-[1.04] font-medium tracking-[-0.045em]">
                                {story.editorialHeading || story.content?.[0]?.heading || story.category}
                            </h2>
                            <p className="mt-3 text-sm font-medium">{story.editorialLabel || story.category}</p>
                        </div>
                        <div className="flex items-center gap-3 text-sm leading-tight">
                            <img className="size-11 rounded-full object-cover" src={editorialPortrait} alt="" loading="lazy" />
                            <div>
                                <p className="font-semibold">Powerkicks Taekwondo</p>
                                <p className="text-neutral-700">Editorial Team</p>
                            </div>
                        </div>
                    </div>
                    <div className={readingColumn}>
                        {story.eventDate && (
                            <time className="block text-xs font-semibold tracking-wider text-[#A61B1B] uppercase" dateTime={story.eventDate}>
                                {eventDateFormat.format(new Date(story.eventDate))}
                            </time>
                        )}
                        {story.description?.split("\n\n").map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                    {story.img && <div className="tablet:col-span-full"><ArticlePhoto photo={story} /></div>}
                    {story.content?.length > 0 && (
                        <div className={readingColumn}>
                            {story.content?.map((section, index) => (
                                <div key={section.id ?? index} className="space-y-2">
                                    {section.heading && (index > 0 || story.editorialHeading) && <h3 className="pt-2 text-xl font-semibold leading-tight">{section.heading}</h3>}
                                    {section.text && <p>{section.text}</p>}
                                    {section.img && <ArticlePhoto photo={section} />}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function NewsArticle() {
    const { slug } = useParams();
    const story = newsItems.find((item) => item.slug === slug);

    return (
        <>
            <NewsArticleNavbar overlay={Boolean(story)} />
            <main>
                {story ? <Article story={story} /> : (
                    <div className="space-y-4 border-t px-page-gutter py-6">
                        <h1 className="text-4xl font-semibold">Article not found</h1>
                        <Link className="underline underline-offset-4" to="/news">Browse all news</Link>
                    </div>
                )}
            </main>
        </>
    );
}
