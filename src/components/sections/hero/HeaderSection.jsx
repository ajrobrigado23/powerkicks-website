import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "../../ui/Button.jsx";

export default function HeroSection({ playEntrance = true }) {

    const sectionRef = useRef(null);
    const entranceRef = useRef(null);
    const videoRef = useRef(null);
    const [hasPlayingFrame, setHasPlayingFrame] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        let frameCallback;

        function revealVideo() {
            if (typeof video.requestVideoFrameCallback === "function") {
                frameCallback = video.requestVideoFrameCallback(() => {
                    frameCallback = undefined;
                    setHasPlayingFrame(true);
                });
            } else {
                setHasPlayingFrame(true);
            }
        }

        // Keep the poster on top until autoplay has a frame to show.
        if (!video.paused && video.readyState >= video.HAVE_FUTURE_DATA) {
            revealVideo();
        } else {
            video.addEventListener("playing", revealVideo, { once: true });
        }

        return () => {
            video.removeEventListener("playing", revealVideo);
            if (frameCallback !== undefined) video.cancelVideoFrameCallback(frameCallback);
        };
    }, []);

    // Set the starting pose before paint and hold it while the loader is visible.
    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                                         paused: true,
                                         defaults: {
                                             ease: "power3.out",
                                         },
                                     });
            entranceRef.current = tl;

            // Resolve animation targets within the hero section.
            const eyebrow = sectionRef.current.querySelector(".hero-eyebrow");
            const headingLines = sectionRef.current.querySelectorAll(".hero-line-inner");
            const paragraph = sectionRef.current.querySelector(".home-para");
            const button = sectionRef.current.querySelector(".hero-button");
            const media = sectionRef.current.querySelector(".hero-media");
            const bottomItems = sectionRef.current.querySelectorAll(".hero-bottom-item");

            /*
            * Overlap the entrance animations to create a cohesive sequence,
            * with the video establishing the visual before the content appears.
            */
            tl
                .from(media, {
                    scale: 1.04,
                    y: 10,
                    duration: 1.35,
                    ease: "power3.out",
                }, 0)

                .from(eyebrow, {
                    opacity: 0,
                    y: 18,
                    duration: 0.5,
                }, "-=0.8")

                .from(headingLines, {
                    yPercent: 100,
                    duration: 0.9,
                    stagger: 0.12,
                }, "-=0.35")

                .from([paragraph, button], {
                    opacity: 0,
                    y: 18,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: "power3.out",
                }, "-=0.35")

                .from(bottomItems, {
                    opacity: 0,
                    y: 14,
                    duration: 0.45,
                    stagger: 0.08,
                    ease: "power3.out",
                }, "-=0.2");

        }, sectionRef);

        // Revert animation styles and restore the DOM when the context is cleaned up.
        return () => {
            entranceRef.current = null;
            ctx.revert();
        };

    }, { scope: sectionRef });

    useLayoutEffect(() => {
        if (playEntrance) entranceRef.current?.play();
    }, [playEntrance]);

    return (
        <section
            ref={sectionRef}
            className="relative grid min-h-screen w-full grid-cols-1 grid-rows-[auto_auto_auto_auto] tablet:h-screen tablet:grid-cols-[1fr_1.5fr] tablet:grid-rows-[auto_1fr_auto]"
        >
            {/* Primary headline and schedule call to action */}
            <div className="row-start-1 col-start-1 z-20 pt-25 pb-5 px-10 tablet:absolute tablet:left-10 tablet:top-[22vh] tablet:p-0">
                <div className="w-full tablet:w-max">
                    <p className="hero-eyebrow mb-1 text-sm font-semibold text-[#7F7F7F]">
                        Trusted by 1,000+ dedicated students
                    </p>

                    <div className="overflow-hidden">
                        <h2 className="hero-line-inner text-[clamp(2.75rem,8vw,4rem)] tablet:text-[clamp(4rem,5vw,4.5rem)] font-bold leading-[0.9] text-black">
                            More than kicks.
                        </h2>
                    </div>

                    <div className="overflow-hidden">
                        <h2 className="hero-line-inner text-[clamp(2.75rem,8vw,4rem)] tablet:text-[clamp(4rem,5vw,4.5rem)] font-bold leading-[0.9] text-black">
                            Built on <span className="text-[#B91C1C]">discipline</span>
                        </h2>
                    </div>

                    <Button
                        className="hero-button inline-flex mt-2 font-bold tracking-wider text-sm text-white uppercase"
                        padding="px-4 py-3"
                    >
                        View Schedule
                    </Button>
                </div>
            </div>

            {/* Supporting copy describing Powerkicks' training approach */}
            <div className="relative z-10 row-start-3 col-start-1 px-10 pt-5 tablet:row-start-2 tablet:col-start-1 tablet:self-end tablet:pb-[8.50rem] min-[1300px]:pb-30">
                <p className="home-para w-full text-[clamp(0.85rem,1.2vw,1rem)] font-medium tracking-[0.025rem] tablet:max-w-md">
                    Powerkicks is a certified taekwondo training center recognized by the Philippine Taekwondo
                    Association, focused on building discipline, structure, and real progress in every student.
                </p>
            </div>

            {/* Background video and gradient overlays */}
            <div
                className="
                    relative row-start-2 col-start-1 min-h-[300px]
                    tablet:row-start-2 tablet:col-start-2
                "
            >
                <div className="absolute inset-0 overflow-hidden bg-black">
                    <div className="hero-media absolute inset-0">
                        <video
                            ref={videoRef}
                            className="hero-video absolute inset-0 block h-full w-full object-cover object-center"
                            preload="metadata"
                            autoPlay
                            muted
                            loop
                            playsInline
                        >
                            <source
                                src="/videos/Powerkicks-Video-Compress-desktop.mp4"
                                media="(min-width: 900px)"
                                type="video/mp4"
                            />
                            <source
                                src="/videos/Powerkicks-Video-Compress-mobile.mp4"
                                type="video/mp4"
                            />
                        </video>

                        <img
                            data-hero-poster
                            src="/videos/powerkicks-hero-poster.webp"
                            alt=""
                            fetchPriority="high"
                            className={`pointer-events-none absolute inset-0 block h-full w-full object-cover object-center motion-safe:transition-opacity motion-safe:duration-200 ${hasPlayingFrame ? "opacity-0" : "opacity-100"}`}
                        />
                    </div>
                </div>

                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/55 to-transparent" />
            </div>

            {/* Supplementary location and organizational affiliation details */}
            <div className="row-start-4 flex items-end justify-between px-10 pt-[2rem] pb-2 text-[8px] font-semibold tracking-[0.025rem] tablet:pt-5 tablet:row-start-3 tablet:col-span-2 max-[650px]:hidden">
                <div className="hero-bottom-item">
                    <p className="text-[#7F7F7F]">Located at</p>
                    <p>Imus,  Dasmarinas and General Trias, Cavite</p>
                </div>
                <div className="hero-bottom-item">
                    <p className="text-[#7F7F7F]">Affiliated by PTA</p>
                    <p>Philippine Taekwondo Association</p>
                </div>
            </div>

        </section>
    );
}
