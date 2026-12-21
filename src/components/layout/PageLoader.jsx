import { useLayoutEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const TENETS = ["Courtesy", "Integrity", "Perseverance", "Self-Control", "Indomitable Spirit"];
const SLIDE_DURATION = 0.8;
const MAX_PREP_MS = 1000;
const MAX_ENTRANCE_STEP = 1 / 30;
const WORD_PAUSE = 0.4;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// Shuffle once when the module is loaded.
const SHUFFLED_TENETS = shuffleArray(TENETS);

export default function PageLoader({ phase, onEntranceComplete, onFadeStart, onExit }) {
    const overlayRef = useRef(null);
    const progressRef = useRef(null);
    const fillTimelineRef = useRef(null);
    const cancelPrepRef = useRef(null);
    const isFading = phase === "fading";

    useLayoutEffect(() => {
        if (isFading) {
            // The scrollbar is back for text measurement, but the overlay still blocks scrolling.
            const overlay = overlayRef.current;
            const preventWheel = (event) => event.preventDefault();
            overlay.addEventListener("wheel", preventWheel, { passive: false });
            return () => overlay.removeEventListener("wheel", preventWheel);
        }

        const { style } = document.documentElement;
        const previousOverflow = style.overflow;
        style.overflow = "hidden";

        return () => {
            style.overflow = previousOverflow;
        };
    }, [isFading]);

    useGSAP(() => {
        const motion = gsap.matchMedia();
        motion.add("(prefers-reduced-motion: no-preference)", () => {
            const words = overlayRef.current.querySelectorAll(".home-loader-word");
            const timeline = gsap.timeline({ paused: true, defaults: { duration: SLIDE_DURATION, ease: "power3.inOut" } });
            gsap.set(words, { yPercent: 100, visibility: "hidden" });
            timeline.set(words[0], { visibility: "visible" })
                .to(words[0], { yPercent: 0, ease: "power2.out" });

            // Repeat the swaps after the first word has made its entrance.
            const cycle = gsap.timeline({ repeat: -1, defaults: { duration: SLIDE_DURATION, ease: "power3.inOut" } });
            words.forEach((word, index) => {
                const next = words[(index + 1) % words.length];
                const start = WORD_PAUSE + index * (WORD_PAUSE + SLIDE_DURATION);
                cycle.set(next, { yPercent: 100, visibility: "visible" }, start)
                    .fromTo(word, { yPercent: 0 }, { yPercent: -100, immediateRender: false }, start)
                    .fromTo(next, { yPercent: 100 }, { yPercent: 0, immediateRender: false }, start)
                    .set(word, { visibility: "hidden" }, start + SLIDE_DURATION);
            });
            timeline.add(cycle);

            // Extend the line in two stages and leave the final stretch for the reveal.
            const progress = progressRef.current;
            const fill = gsap.timeline({ paused: true })
                .to(progress, { scaleX: 0.58, duration: 1, ease: "power3.inOut" })
                .to(progress, { scaleX: 0.9, duration: 4.5, ease: "power1.out" });
            fillTimelineRef.current = fill;

            let pending = true;
            let frame;
            const timeout = window.setTimeout(start, MAX_PREP_MS);

            function cancel() {
                gsap.ticker.remove(advanceEntrance);
                pending = false;
                window.clearTimeout(timeout);
                window.cancelAnimationFrame(frame);
            }

            // Keep a delayed browser frame from skipping the visible entrance.
            let entranceTime = 0;
            function advanceEntrance(time, deltaMs) {
                entranceTime = Math.min(SLIDE_DURATION, entranceTime + Math.min(deltaMs / 1000, MAX_ENTRANCE_STEP));
                timeline.time(entranceTime);
                fill.time(entranceTime);
                if (entranceTime < SLIDE_DURATION) return;

                gsap.ticker.remove(advanceEntrance);
                timeline.play();
                fill.play();
                onEntranceComplete(performance.now());
            }

            function start() {
                if (!pending) return;
                cancel();
                gsap.ticker.add(advanceEntrance);
            }

            function afterPaint() {
                if (!pending) return;
                frame = requestAnimationFrame(() => {
                    frame = requestAnimationFrame(start);
                });
            }

            cancelPrepRef.current = cancel;
            document.fonts.load('700 1em "Humane"').then(afterPaint, afterPaint);
            return cancel;
        }, overlayRef);

        return () => motion.revert();
    }, { scope: overlayRef });

    const isExiting = phase === "exiting" || phase === "fading";

    useGSAP(() => {
        if (!isExiting) return;
        cancelPrepRef.current?.();

        if (window.matchMedia(REDUCED_MOTION).matches) {
            onExit();
            return;
        }

        // Continue from the current fill instead of restarting the bar at zero.
        fillTimelineRef.current?.kill();
        gsap.timeline({ onComplete: onExit })
            .to(progressRef.current, { scaleX: 1, duration: 0.42, ease: "power2.inOut" })
            .to(overlayRef.current, {
                autoAlpha: 0,
                duration: 0.3,
                ease: "power2.inOut",
                onStart: onFadeStart,
            });
    }, { scope: overlayRef, dependencies: [isExiting, onFadeStart, onExit], revertOnUpdate: true });

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[100] grid touch-none place-items-center overflow-hidden overscroll-none bg-black text-white shadow-[0_0_0_2px_#000]"
            data-lenis-prevent
        >
            <p className="sr-only" role="status">Loading Power Kicks Taekwondo</p>

            <div aria-hidden="true">
                <div
                    ref={progressRef}
                    className="absolute inset-x-0 top-0 h-[5px] origin-left bg-white"
                    style={{ transform: "scaleX(0.12)" }}
                />

                <div className="mx-4 grid overflow-hidden text-center font-humane text-[clamp(2.75rem,11vw,9rem)] leading-[0.85] font-bold uppercase">
                    {SHUFFLED_TENETS.map((tenet, index) => (
                        <span
                            key={tenet}
                            className={`home-loader-word col-start-1 row-start-1 grid place-items-center text-balance ${index === 0 ? "" : "invisible"}`}
                        >
                            {tenet}
                        </span>
                    ))}
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-8">
                    <p className="text-xs font-semibold tracking-[0.13em]">POWERKICKS TAEKWONDO</p>
                    <span className="size-5 shrink-0 rounded-full border-3 border-white/35 border-t-white motion-safe:animate-spin" />
                </div>
            </div>
        </div>
    );
}
