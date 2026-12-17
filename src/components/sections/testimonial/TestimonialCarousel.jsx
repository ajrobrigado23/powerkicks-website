import { useLayoutEffect, useRef, useState } from "react";
import SlideUpText from "../../animations/SlideUpText.jsx";
import TestimonialCard from "./TestimonialCard.jsx";

const formatPage = number => String(number).padStart(2, "0");

export default function TestimonialCarousel({ testimonials }) {
    const trackRef = useRef(null);
    const [stops, setStops] = useState([0]);
    const [page, setPage] = useState(0);

    useLayoutEffect(() => {
        const track = trackRef.current;
        let positions = [0];

        function syncPage() {
            const nearest = positions.reduce((best, position, index) =>
                Math.abs(position - track.scrollLeft) < Math.abs(positions[best] - track.scrollLeft) ? index : best, 0);
            setPage(nearest);
        }

        function measure() {
            const end = track.scrollWidth - track.clientWidth;
            // Several trailing cards share the same final reachable scroll position.
            positions = [...new Set(Array.from(track.children, card => Math.min(card.offsetLeft, end)))];
            setStops(positions);
            syncPage();
        }

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(track);
        track.addEventListener("scroll", syncPage, { passive: true });
        return () => {
            observer.disconnect();
            track.removeEventListener("scroll", syncPage);
        };
    }, [testimonials]);

    function goTo(index) {
        trackRef.current.scrollTo({ left: stops[index] });
    }

    const first = page === 0;
    const last = page === stops.length - 1;
    const buttonClass = "inline-flex min-h-11 items-center font-bold uppercase disabled:text-[#737373]";

    return (
        <>
            <div ref={trackRef} role="region" aria-label="Student testimonials" tabIndex={0}
                 className="relative -mr-page-gutter grid auto-cols-[85%] grid-flow-col gap-[clamp(1rem,1.5vw,2rem)]
                            snap-x snap-mandatory overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth
                            [scrollbar-width:none] min-[651px]:auto-cols-[44%] min-[1100px]:auto-cols-[25%]">
                {testimonials.map((testimonial, index) => (
                    <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
                ))}
            </div>
            <div className="mt-[clamp(1.5rem,3vw,3.5rem)] flex items-center justify-between gap-3">
                <p aria-live="polite" aria-atomic="true" className="flex items-baseline gap-2 font-bold tabular-nums">
                    <span className="text-xs uppercase">Page</span>
                    <span className="text-xl">{formatPage(page + 1)}</span>
                    <span className="sr-only">of</span>
                    <span className="border-l border-[#C8C5BA] pl-2 text-xl text-[#737373]">{formatPage(stops.length)}</span>
                </p>
                <div className="flex gap-[clamp(1rem,2.5vw,3rem)]">
                    <button type="button" className={buttonClass} disabled={first} onClick={() => goTo(page - 1)}
                            aria-label="Previous testimonial">
                        <SlideUpText isArrowLeft disabled={first}>Prev</SlideUpText>
                    </button>
                    <button type="button" className={buttonClass} disabled={last} onClick={() => goTo(page + 1)}
                            aria-label="Next testimonial">
                        <SlideUpText isArrowRight disabled={last}>Next</SlideUpText>
                    </button>
                </div>
            </div>
        </>
    );
}
