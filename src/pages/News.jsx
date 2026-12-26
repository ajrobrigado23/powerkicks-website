import NewsNavbar from "../components/layout/NewsNavbar.jsx";
import NewsScrollColumn from "../components/sections/news/NewsScrollColumn.jsx";
import NewsCard from "../components/sections/news/NewsCard.jsx";
import NewsList from "../components/sections/news/NewsList.jsx";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { newsItems } from "../data/news.js";

const categories = [
    "Tournament Results Awards",
    "Belt Promotions Achievements",
    "Athlete Spotlights",
    "Upcoming Events",
    "Club Announcements",
];

export default function News({ playHeroEntrance }) {
    const pageRef = useRef(null);

    // Add these animations ScrollTrigger pinning, overlapping sections, or stacked sections on scroll.
    const leftColumnRef = useRef(null);
    const rightColumnRef = useRef(null);

    // ScrollTrigger pinning + scrub - Pins the outer section while animating its inner content vertically.
    const newsContentRef = useRef(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(width < 64rem) and (prefers-reduced-motion: no-preference)",
            () => {
                const leftColumn = leftColumnRef.current;
                const rightColumn = rightColumnRef.current;
                const newsContent = newsContentRef.current;

                const getScrollDistance = () =>
                    Math.max(
                        0,
                        newsContent.scrollHeight - rightColumn.clientHeight
                    );

                // First animation: Overlapping section reveal.
                ScrollTrigger.create({
                                         id: "powerkicks-reveal",
                                         trigger: leftColumn,
                                         start: "top top",
                                         endTrigger: rightColumn,
                                         end: "top top",
                                         pin: leftColumn,
                                         pinSpacing: false,
                                         invalidateOnRefresh: true,
                                         refreshPriority: 1,
                                     });

                // Second animation: Pin the news section
                // while scrolling its inner content.
                gsap.to(newsContent, {
                    y: () => -getScrollDistance(),
                    ease: "none",

                    scrollTrigger: {
                        id: "news-scroll",
                        trigger: rightColumn,
                        start: "top top",
                        end: () => `+=${Math.max(1, getScrollDistance())}`,
                        pin: rightColumn,
                        pinSpacing: true,
                        scrub: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        // markers: true,
                    },
                });

                ScrollTrigger.refresh();
            }
        );

        return () => mm.revert();
    }, []);

    useGSAP(() => {
        if (!playHeroEntrance) return;
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const cover = leftColumnRef.current;
            const feed = newsContentRef.current;
            const categories = SplitText.create(cover.querySelector("ol"), {
                type: "lines",
                mask: "lines",
                aria: "none",
            });
            gsap.timeline({ defaults: { duration: 0.8, ease: "power4.out" } })
                .from("#news-nav a, #news-nav button", { y: 12, opacity: 0, stagger: 0.04, clearProps: "transform,opacity" }, 0)
                .from("#journal-title", { y: 8, opacity: 0 }, 0.08)
                .from(categories.lines, {
                    yPercent: 105, stagger: 0.06, onComplete: () => categories.revert(),
                }, 0.12)
                .from("[data-journal-captions] p", { y: 8, opacity: 0, stagger: 0.04 }, 0.4);

            const article = feed.querySelector("article");
            const reveal = gsap.timeline({ paused: true })
                .from(feed.querySelector("h3"), { y: 12, opacity: 0, duration: 0.8, ease: "power4.out" }, 0)
                .fromTo(article.querySelector("img"), { clipPath: "inset(100% 0 0 0)" }, {
                    clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power3.out", clearProps: "clipPath",
                }, 0);

            // Observe the article so the photo's animated mask cannot affect its trigger.
            const observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    reveal.play();
                    observer.disconnect();
                }
            });
            if (window.matchMedia("(min-width: 64rem)").matches) {
                reveal.delay(0.25).play();
            } else {
                observer.observe(article);
            }
            return () => {
                observer.disconnect();
                categories.revert();
            };
        }, pageRef);
        return () => media.revert();
    }, { scope: pageRef, dependencies: [playHeroEntrance], revertOnUpdate: true });

    return (
        <div ref={pageRef} className="
            flex min-h-dvh flex-col
            bg-black text-white
            lg:h-dvh lg:overflow-hidden
        ">

            <NewsNavbar/>

            <main className="
                flex-1
                lg:grid
                lg:min-h-0
                lg:grid-cols-[60%_40%]
            ">

                {/* Left column - 60% */}
                <section
                    ref={leftColumnRef}
                    aria-labelledby="journal-title"
                    className="@container relative z-0 grid min-h-dvh grid-rows-[1fr_auto_1fr] bg-white px-page-gutter text-black lg:h-full lg:min-h-0">
                    <h1 id="journal-title" className="max-phone:sr-only mt-17 self-start justify-self-end text-right font-medium text-[0.60rem] leading-tight uppercase lg:mt-4">
                        <span className="block font-bold">2026 Edition</span>
                        Powerkicks Journal
                    </h1>

                    <ol aria-label="Journal categories" className="row-start-2 py-4 text-center text-[clamp(1.375rem,6.15cqw,5rem)] leading-[0.94] font-bold tracking-[-0.04em] uppercase">
                        {categories.map((category, index) => {
                            const [firstWord, ...rest] = category.split(" ");
                            return (
                                <li key={category} className="inline">
                                    <span className="whitespace-nowrap">
                                        <sup className="font-semibold static me-[0.16em] align-top text-[0.44em] leading-tight tracking-normal">{String(index + 1).padStart(2, "0")}.</sup>
                                        {firstWord}
                                    </span>{" "}{rest.join(" ")}{" "}
                                </li>
                            );
                        })}
                    </ol>

                    <div data-journal-captions className="row-start-3 grid grid-cols-3 items-end gap-2 self-end pb-4 text-[clamp(0.55rem,1.694cqw,0.60rem)] font-medium leading-tight uppercase">
                        <p><strong className="block">Based in</strong>Cavite, Philippines</p>
                        <p className="text-center">News &amp; Highlights</p>
                        <p className="justify-self-end"><strong className="block">In focus</strong>Powerkicks in action</p>
                    </div>
                </section>

                {/* Right column - 40% */}
                <section
                    ref={rightColumnRef}
                    className="
                                relative z-10
                                min-h-dvh bg-black
                                motion-safe:max-lg:h-dvh
                                motion-safe:max-lg:overflow-hidden
                                lg:contents
                               "
                >
                    <div
                        ref={newsContentRef}
                        className="flow-root lg:contents"
                    >
                        <NewsScrollColumn>
                            {/* Latest news */}
                            <div className="mt-18 mb-12">
                                <h3 className="text-[clamp(3.50rem,4vw,5rem)] font-medium leading-[-0.04em] mb-2 lg:text-[clamp(2rem,3.50vw,5rem)]">
                                    The Latest News
                                </h3>

                                <div className="flex flex-col gap-6">
                                    <NewsCard
                                        title={newsItems[0].title}
                                        description={newsItems[0].description}
                                        loading="eager"
                                    />
                                    <NewsCard
                                        title={newsItems[0].title}
                                        description={newsItems[0].description}
                                    />
                                </div>
                            </div>

                            {/* News list */}
                            <div className="flex flex-col">
                                <h3 className="text-[clamp(3.50rem,4vw,5rem)] font-medium leading-[-0.04em] mb-2 lg:text-[clamp(2rem,3.50vw,5rem)]">
                                    September 2026
                                </h3>
                                <NewsList />
                            </div>
                        </NewsScrollColumn>
                    </div>
                </section>

            </main>
        </div>
    );
}
