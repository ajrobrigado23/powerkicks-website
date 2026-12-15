import TestimonialCard from "./TestimonialCard.jsx";
import {useMemo} from "react";

export default function TestimonialCarousel({
                                                currentPage,
                                                testimonials,
                                                cardsPerPage = 3
}) {

    // memoize the grouped testimonials so they only recalculate when testimonials or cardsPerPage changes
    const groupedTestimonials = useMemo(() => {
        // render each group as one full page
       const groups = [];

       // loop through the testimonials based on how many cards should appear per page
        for (let i = 0; i < testimonials.length; i += cardsPerPage) {
            // move from page 1 to page 2, instead of sliding card by card.
            // take a chunk of testimonials and add it as one full carousel page
            groups.push(testimonials.slice(i, i + cardsPerPage));
        }

        // return the final grouped testimonial pages
       return groups

        // re-run this grouping only when testimonials or cardsPerPage changes
    }, [testimonials, cardsPerPage]);

    return(
        <div className="w-full overflow-x-hidden overflow-y-visible max-tablet:h-full">

            <div
                className="flex transition-transform duration-500 ease-out will-change-transform max-tablet:h-full"
                style={{ transform: `translateX(-${currentPage * 100}%)` }}
            >
                {groupedTestimonials.map((group, pageIndex) => (
                    <div
                        key={pageIndex}
                        className="flex min-w-full max-tablet:h-full"
                    >
                        {group.map((testimonial, index) => (
                            <div
                                key={index}
                                className="shrink-0 max-tablet:h-full tablet:flex"
                                style={{ width: `${100 / cardsPerPage}%` }}
                            >
                                <TestimonialCard
                                    name={testimonial.name}
                                    title={testimonial.title}
                                    quotes={testimonial.quotes}
                                    image={testimonial.img}
                                    isLastCardInPage={index === group.length - 1}
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>

        </div>
    );
}
