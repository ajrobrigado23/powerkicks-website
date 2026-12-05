import NewsArticleNavbar from "../components/layout/NewsArticleNavbar.jsx";
import { newsItems } from "../data/news.js";

export default function NewsArticle() {

    return (
        <>
            <NewsArticleNavbar></NewsArticleNavbar>

            <main className="px-6 pt-[6rem] pb-20 md:px-10">

                <article className="grid grid-cols-12 gap-x-6 gap-y-10">

                    {/* Article image */}
                    <figure className="col-span-12">
                        <img
                            src={newsItems[0].img}
                            className="w-full h-[500px] object-cover object-top"
                            alt={newsItems[0].title}
                        />

                        <figcaption className="mt-2 text-right text-xs font-medium">
                            © Powerkicks Taekwondo — October 28, 2026
                        </figcaption>
                    </figure>

                    {/* Article heading */}
                    <header
                        className="col-span-12 text-center text-[clamp(1.75rem,2.75vw,3rem)] font-semibold leading-tight">
                        {newsItems[0].title}
                    </header>

                    <div className="col-span-4 col-start-2 flex flex-col">
                        <p className="mt-2 text-sm font-medium">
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

                    {/* Additional images */}

                </article>

            </main>
        </>
    );

}