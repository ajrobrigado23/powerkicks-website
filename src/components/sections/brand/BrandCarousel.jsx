import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function BrandCarousel({ brands }) {
    // Scope GSAP to the carousel instance.
    const containerRef = useRef(null);

    // Track that is translated horizontally for the marquee effect.
    const trackRef = useRef(null);

    useGSAP(() => {
        const track = trackRef.current;

        if (!track) return;

        const images = Array.from(track.querySelectorAll("img"));
        const pendingImages = new Set(images);
        const cleanups = [];

        let animation = null;
        let cancelled = false;

        // Start the marquee once all logos have settled.
        const startAnimation = () => {
            if (cancelled || animation) return;

            const singleWidth = track.scrollWidth / 4;

            if (singleWidth <= 0) return;

            animation = gsap.fromTo(
                track,
                { x: 0 },
                {
                    x: -singleWidth,
                    duration: 30,
                    ease: "none",
                    repeat: -1,
                }
            );
        };

        images.forEach((img) => {
            // Handle successful and failed image requests.
            const handleComplete = () => {
                if (!pendingImages.delete(img)) return;

                if (pendingImages.size === 0) {
                    startAnimation();
                }
            };

            img.addEventListener("load", handleComplete);
            img.addEventListener("error", handleComplete);

            cleanups.push(() => {
                img.removeEventListener("load", handleComplete);
                img.removeEventListener("error", handleComplete);
            });

            // Handle images that are already cached or completed.
            if (img.complete) {
                handleComplete();
            }
        });

        if (pendingImages.size === 0) {
            startAnimation();
        }

        // Clean up listeners and animation on unmount.
        return () => {
            cancelled = true;

            cleanups.forEach((cleanup) => cleanup());

            animation?.revert();
        };

    }, { scope: containerRef });

    return (
        <div className="flex flex-col items-center justify-center pt-[2rem]">
            <div
                ref={containerRef}
                className="w-5/6 overflow-hidden"
                style={{
                    // Fade the edges to create a soft transition into the viewport.
                    maskImage:
                        "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                }}
            >
                <div ref={trackRef} className="flex w-max">
                    {/*
                     * Duplicate the logo set so the next cycle is already
                     * in place when the current cycle leaves the viewport.
                     */}
                    {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
                        <div
                            key={i}
                            className="flex h-full items-center justify-center px-10 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                        >
                            <img
                                src={brand.logo}
                                alt={brand.name}
                                className="h-25 object-contain"
                                loading="eager"
                                decoding="async"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}