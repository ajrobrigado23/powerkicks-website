import { useLayoutEffect, useRef, useState } from "react";
import SlideUpText from "../../animations/SlideUpText.jsx";
import TestimonialCard from "./TestimonialCard.jsx";

const formatPage = number => String(number).padStart(2, "0");

export default function TestimonialCarousel({ testimonials }) {
    const trackRef = useRef(null);
    const targetRef = useRef(null);
    const [stops, setStops] = useState([0]);
    const [page, setPage] = useState(0);

    useLayoutEffect(() => {
        const track = trackRef.current;
        let positions = [0];

        function syncPage() {
            if (targetRef.current !== null) {
                if (Math.abs(track.scrollLeft - targetRef.current) > 1) return;
                targetRef.current = null;
            }
            const nearest = positions.reduce((best, position, index) =>
                Math.abs(position - track.scrollLeft) < Math.abs(positions[best] - track.scrollLeft) ? index : best, 0);
            setPage(nearest);
        }

        function measure() {
            const end = track.scrollWidth - track.clientWidth;
            const trailingGap = parseFloat(getComputedStyle(track).paddingRight);
            const interior = [];
            for (const card of Array.from(track.children).slice(1, -1)) {
                // When the last card already fits, snap directly to its padded end.
                const beforeLastCardFits = card.offsetLeft < end - trailingGap - 1;
                card.style.scrollSnapAlign = beforeLastCardFits ? "start" : "none";
                if (beforeLastCardFits) interior.push(card.offsetLeft);
            }
            positions = end > 1 ? [0, ...interior, end] : [0];
            targetRef.current = null;
            setStops(positions);
            syncPage();
        }

        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(track);
        function releaseTarget() {
            targetRef.current = null;
            syncPage();
        }
        const interruptEvents = ["pointerdown", "wheel", "keydown"];
        interruptEvents.forEach(event => track.addEventListener(event, releaseTarget, { passive: true }));
        track.addEventListener("scroll", syncPage, { passive: true });
        track.addEventListener("scrollend", releaseTarget);
        return () => {
            observer.disconnect();
            interruptEvents.forEach(event => track.removeEventListener(event, releaseTarget));
            track.removeEventListener("scroll", syncPage);
            track.removeEventListener("scrollend", releaseTarget);
        };
    }, [testimonials]);

    function goTo(index) {
        const left = stops[index];
        targetRef.current = left;
        setPage(index);
        trackRef.current.scrollTo({ left });
    }

    const first = page === 0;
    const last = page === stops.length - 1;
    const buttonClass = "inline-flex min-h-11 items-center font-bold uppercase disabled:text-[#737373]";

    return (
        <>
            <div ref={trackRef} role="region" aria-label="Student testimonials" tabIndex={0}
                 className="relative -mx-page-gutter grid auto-cols-[85%]
                            grid-flow-col items-stretch [--card-gap:clamp(1rem,1.5vw,2rem)] gap-(--card-gap)
                            pl-page-gutter pr-(--card-gap) [&>:first-child]:scroll-ml-page-gutter
                            [&>:last-child]:snap-end [&>:last-child]:scroll-mr-(--card-gap)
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
