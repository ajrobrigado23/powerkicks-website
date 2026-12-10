import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import SlideUpText from "../../animations/SlideUpText.jsx";
import BrandSection from "../brand/BrandSection.jsx";

export default function HeroSection({ playEntrance = true, videoSectionRef }) {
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

        // Keep the poster visible until autoplay has a frame to show.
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

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const timeline = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        entranceRef.current = timeline;

        timeline
            .from(".hero-line", { yPercent: 100, duration: 0.9, stagger: 0.12 })
            .from(".hero-copy", { opacity: 0, y: 18, duration: 0.55 }, "-=0.4");

        return () => {
            entranceRef.current = null;
        };
    }, { scope: sectionRef });

    useLayoutEffect(() => {
        if (playEntrance) entranceRef.current?.play();
    }, [playEntrance]);

    return (
        <section ref={sectionRef} aria-labelledby="home-hero-title">
            <div
                className="grid items-end gap-6 px-page-gutter pt-26 pb-[clamp(3rem,3.25vw,5rem)] text-[clamp(0.95rem,1.15vw,1.125rem)]
                           max-phone:pt-32 max-phone:pb-5
                           tablet:grid-cols-[minmax(0,1fr)_clamp(32%,26.5em,40%)] tablet:gap-x-10
                           tablet:pt-[clamp(8rem,3.50rem_+_6.75vw,12.75rem)]"
            >
                <h1
                    id="home-hero-title"
                    className="text-[clamp(2.875rem,12.2cqw,3.125rem)] leading-[0.98] font-semibold tracking-[-0.020em]
                               text-[#171A18] tablet:text-[clamp(2.75rem,5.6vw,6rem)]"
                >
                    <span className="block overflow-hidden">
                        <span className="hero-line block">Build discipline,</span>
                    </span>{" "}
                    <span className="block overflow-hidden">
                        <span className="hero-line block">one kick at</span>
                    </span>{" "}
                    <span className="block overflow-hidden">
                        <span className="hero-line block text-[#646464]">a time.</span>
                    </span>
                </h1>

                <div className="hero-copy">
                    <p className="max-w-[60ch] leading-relaxed font-medium text-[#171A18]">
                        At Powerkicks Taekwondo in Cavite, we teach students one kick at a time. Each class gives
                        them a chance to sharpen their focus, practice with a partner, and find the&nbsp;discipline to
                        try again.
                    </p>
                    <Link
                        to="/contact"
                        aria-label="Get Free Trial"
                        className="mt-4 inline-flex rounded-full bg-[#B91C1C] text-xs font-bold text-white uppercase
                                   focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
                    >
                        <SlideUpText isButton padding="px-4 py-3">Get Free Trial</SlideUpText>
                    </Link>
                </div>
            </div>

            <BrandSection />

            <div ref={videoSectionRef} className="relative h-[60vh] w-full overflow-hidden bg-black">
                <video
                    ref={videoRef}
                    className="absolute inset-0 block h-full w-full object-cover object-top"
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
                    className={`pointer-events-none absolute inset-0 block h-full w-full object-cover object-top
                                motion-safe:transition-opacity motion-safe:duration-200 ${hasPlayingFrame ? "opacity-0" : "opacity-100"}`}
                />
            </div>
        </section>
    );
}
