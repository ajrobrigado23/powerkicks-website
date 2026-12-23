import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

export default function EditorialPicture({
    src,
    alt,
    priority = false,
    className = "h-[550px]",
    objectPosition,
    ready = true,
    revealOnMount = false,
    curtainReveal = false,
}) {
    const containerRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(() => {
        if (!ready) return;
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(
                imageRef.current,
                curtainReveal ? { clipPath: "inset(100% 0 0 0)" } : {
                    scale: 1.25,
                    yPercent: 7,
                    filter: "brightness(0.5)",
                },
                {
                    ...(curtainReveal ? { clipPath: "inset(0% 0 0 0)", clearProps: "clipPath" } : { scale: 1.2, yPercent: 5, filter: "brightness(1)" }),
                    ease: curtainReveal || revealOnMount ? "power3.out" : "none",
                    duration: curtainReveal || revealOnMount ? 1.2 : 0.5,
                    delay: 0.1,
                    scrollTrigger: revealOnMount ? undefined : {
                        trigger: containerRef.current,
                        start: "top 85%",
                        end: "top 30%",
                        toggleActions: "play none none none",
                        once: true,
                    },
                }
            );
        });
        return () => media.revert();
    }, { scope: containerRef, dependencies: [ready, revealOnMount, curtainReveal], revertOnUpdate: true });

    return (
        <div
            ref={containerRef}
            className={`w-full overflow-hidden ${className}`}
        >
            <img
                ref={imageRef}
                src={src}
                alt={alt}
                style={{ objectPosition }}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                decoding="async"
                className="block h-full w-full object-[center_20%] object-cover"
            />
        </div>
    );
}
