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

                    {/* Article information */}

                    {/* Article content */}

                    {/* Additional images */}

                </article>

            </main>
        </>
    );

}