import NewsArticleNavbar from "../components/layout/NewsArticleNavbar.jsx";
import { newsItems } from "../data/news.js";
import PowerkicksMarqueeSection from "../components/sections/marquee/PowerkicksMarqueeSection.jsx";
import Footer from "../components/layout/Footer.jsx";

export default function NewsArticle() {

    return (
        <>
            <NewsArticleNavbar></NewsArticleNavbar>

            <main className="px-page-gutter pt-[2rem] pb-20">

                <article className="grid grid-cols-12 gap-x-6 gap-y-12">

                    {/* Article image */}
                    {/* Article image */}
                    <figure className="col-span-12">
                        <img
                            src={newsItems[0].img}
                            className="w-full h-[500px] object-cover object-top"
                            alt={newsItems[0].title}
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                        />

                        <figcaption className="mt-2 text-right text-xs font-medium">
                            © Powerkicks Taekwondo — October 28, 2026
                        </figcaption>
                    </figure>

                    {/* Article heading */}
                    <header
                        className="col-span-12 col-start-2 text-[clamp(1.75rem,3.25vw,4rem)] font-semibold leading-tight">
                        {newsItems[0].title}
                    </header>

                    <div className="col-span-4 col-start-2 flex flex-col -mt-6">
                        <p className="text-sm font-medium">
                            Wednesday, October 28th, 2026 <span className="text-[#7F7F7F]">- Bacoor, Cavite</span>
                        </p>
                        <p className="text-[0.65rem] font-medium italic">Author by: John Doe</p>
                    </div>

                    {/* Article information */}
                    <p className="col-span-10 col-start-2 text-justify leading-loose">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
                        the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley,
                        the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and
                        scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many
                        decades, but also the leap into electronic typesetting, remaining essentially unchanged.
                    </p>

                    {/* Article content */}
                    <figure className="col-span-5 col-start-2">
                        <img
                            src={newsItems[0].img}
                            className="w-full h-[500px] object-cover object-top"
                            alt={newsItems[0].title}
                            loading="lazy"
                            decoding="async"
                        />

                        <figcaption className="mt-2 text-right text-xs font-medium">
                            © Powerkicks Taekwondo — October 28, 2026
                        </figcaption>
                    </figure>

                    <figure className="col-span-5 col-start-7">
                        <img
                            src={newsItems[0].img}
                            className="w-full h-[500px] object-cover object-top"
                            alt={newsItems[0].title}
                            loading="lazy"
                            decoding="async"
                        />

                        <figcaption className="mt-2 text-right text-xs font-medium">
                            © Powerkicks Taekwondo — October 28, 2026
                        </figcaption>
                    </figure>

                    <p className="col-span-10 col-start-2 text-justify leading-loose">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
                        the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley,
                        the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and
                        scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many
                        decades, but also the leap into electronic typesetting, remaining essentially unchanged.
                    </p>

                </article>

            </main>

            <PowerkicksMarqueeSection
                backgroundColorBlack={false}
                textIsBlack={true}
            />

            <Footer backgroundColorBlack={false} textColorWhite={false}></Footer>
        </>
    );

}