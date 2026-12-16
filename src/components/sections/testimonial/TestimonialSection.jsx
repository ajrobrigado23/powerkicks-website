import {useEffect, useState} from "react";
import TestimonialCarousel from "./TestimonialCarousel.jsx";
import SlideUpText from "../../animations/SlideUpText.jsx";
import blackBeltImg from "../../../assets/images/black-background-black-belt.jpg"
import quotesImg from "../../../assets/images/quotes-2.png"
import { testimonials } from "./testimonials.js";

export default function TestimonialSection() {

    const [currentPage, setCurrentPage] = useState(0);

    // Number of testimonial cards displayed per page based on viewport width.
    const [cardsPerPage, setCardsPerPage] = useState(3);

    // Derive the number of available carousel pages from the current card count.
    const totalPages = Math.ceil(testimonials.length / cardsPerPage);

    // Clamp the active page to the valid range when the page count changes.
    const safeCurrentPage = Math.max(0, Math.min(currentPage, totalPages - 1));

    // Disable navigation when the carousel reaches either boundary.
    const isPrevDisabled = safeCurrentPage === 0;
    const isNextDisabled = safeCurrentPage === totalPages - 1;

    // Update the number of visible testimonial cards whenever the screen size changes
    useEffect(() => {
        const updateCardsPerPage = () => {
            if (window.innerWidth < 651) {
                setCardsPerPage(1);
            } else if (window.innerWidth < 900) {
                setCardsPerPage(2);
            } else {
                setCardsPerPage(3);
            }
        };

        // Set the initial card count before listening for viewport changes.
        updateCardsPerPage();

        window.addEventListener("resize", updateCardsPerPage);

        // Remove the listener when the component unmounts.
        return () => window.removeEventListener("resize", updateCardsPerPage);

    }, []);

    const nextSlide = () => {

        // Prevent advancing beyond the final carousel page.
        if (safeCurrentPage === totalPages - 1)
            return;

        setCurrentPage(currentPage => currentPage + 1);
    };

    const prevSlide = () => {

        // Prevent navigating before the first carousel page.
        if (safeCurrentPage === 0)
            return
        setCurrentPage(currentPage => currentPage - 1);
    };

    return (
        <section aria-labelledby="testimonials-title" className="w-full bg-white px-page-gutter py-8">
            <div className="flex flex-col py-20 gap-y-12 tablet:gap-y-[clamp(4rem,8vw,8rem)]">
                <header
                    className="grid items-end gap-y-12 text-[clamp(0.95rem,1.15vw,1.125rem)] text-black
                               tablet:grid-cols-[minmax(0,1fr)_clamp(46%,30em,55%)] tablet:gap-x-10"
                >
                    <div>
                        <p className="text-xs font-bold tracking-wider text-[#666666] uppercase">Student Voices</p>
                        <h2
                            id="testimonials-title"
                            className="mt-4 text-[clamp(2.875rem,12.2cqw,3.125rem)] leading-[0.94]
                                       font-semibold tracking-[-0.02em]
                                       tablet:text-[clamp(4.0625rem,calc(8.072917vw_-_3.6875rem),6rem)]"
                        >
                            In their own words,<br className="hidden tablet:block" />{" "}
                            on and off the<br className="hidden tablet:block" />{" "}
                            <span className="text-[#666666]">mat.</span>
                        </h2>
                    </div>
                    <p className="leading-normal">
                        Powerkicks Taekwondo students share what they remember from training, what challenged them,
                        and what they carry into everyday life.
                    </p>
                </header>
                {/* Testimonial Section */}
                <div className="grid grid-cols-1 items-stretch tablet:-mx-page-gutter min-[1200px]:grid-cols-[72px_3fr_1fr]">
                    {/* Column 1 */}
                    <div
                        className="
                                    hidden
                                    min-[1200px]:col-start-1
                                    min-[1200px]:flex
                                    min-[1200px]:w-[72px]
                                    flex-col
                                    justify-center
                                    items-center
                                    gap-4
                                    border
                                    border-[#C8C5BA]
                                    text-[clamp(0.85rem,1.5vw,1.25rem)]
                                    font-semibold
                                    p-4
                                "
                    >
                        {
                            // create 2 empty items because totalPages is 2 - [undefined, undefined]
                            Array.from({length: totalPages})
                                .map((_, index) => (
                                    <p
                                        key={index}
                                        className={safeCurrentPage === index
                                            ? "text-[clamp(0.85rem,1.5vw,1.50rem)]"
                                            : "text-xs text-[#7F7F7F]"
                                        }
                                    >
                                        {
                                            // padStart(2, "0") makes it always 2 digits:
                                            String(index + 1)
                                                .padStart(2, "0") // 01
                                        }
                                    </p>
                                ))}
                    </div>
                    {/* Column 2 */}
                    <div
                        className="col-start-1 relative flex max-tablet:h-full border border-[#C8C5BA] overflow-x-hidden min-[1200px]:border-l-0 min-[1200px]:col-start-2">
                        <TestimonialCarousel
                            currentPage={safeCurrentPage}
                            testimonials={testimonials}
                            cardsPerPage={cardsPerPage}
                        />

                        {/* Buttons section */}
                        <div
                            className="absolute bottom-4 right-6 flex gap-8 text-[clamp(0.875rem,0.8rem_+_0.2vw,1rem)] font-bold tablet:left-6 tablet:bottom-5">
                            {/* Prev Button */}
                            <button
                                type="button"
                                onClick={prevSlide}
                                disabled={isPrevDisabled}
                                className={`
                                            m-0 inline-flex p-0 uppercase
                                            ${isPrevDisabled
                                    ? "cursor-not-allowed text-[#7F7F7F]"
                                    : "cursor-pointer text-black"
                                }
                                        `}
                                aria-label="Show previous testimonials"
                            >
                                <SlideUpText
                                    isArrowLeft={true}
                                    disabled={isPrevDisabled}
                                >
                                    Prev
                                </SlideUpText>
                            </button>

                            {/* Next Button */}
                            <button
                                type="button"
                                onClick={nextSlide}
                                disabled={isNextDisabled}
                                className={`
                                            m-0 inline-flex p-0 uppercase
                                            ${isNextDisabled
                                    ? "cursor-not-allowed text-[#7F7F7F]"
                                    : "cursor-pointer text-black"
                                }
                                        `}
                                aria-label="Show next testimonials"
                            >
                                <SlideUpText
                                    isArrowRight={true}
                                    disabled={isNextDisabled}
                                >
                                    Next
                                </SlideUpText>
                            </button>
                        </div>

                    </div>
                    {/* Column 3 */}
                    <div className="relative hidden min-[1200px]:col-start-3 min-[1200px]:block">
                        <img
                            className="absolute inset-0 size-full object-cover object-center"
                            src={blackBeltImg}
                            alt="black belt dobuk with black background"
                        />
                    </div>
                </div>

            </div>
            {/* Bottom section */}
            <div className="flex justify-between items-end pt-6">
                <div className="flex justify-center items-end gap-6">
                    <img
                        className="block object-contain w-5 h-5"
                        src={quotesImg}
                        alt="quotes"/>
                    <p className="tracking-[0.025rem] text-[clamp(0.45rem,1vw,0.65rem)] font-medium">Strong body. Strong
                        mind. Strong life</p>
                </div>
                <p className="uppercase tracking-[0.025rem] font-semibold text-[clamp(0.45rem,1vw,0.65rem)]">Powerkicks
                    Taekwondo</p>
            </div>

        </section>
    );
}
