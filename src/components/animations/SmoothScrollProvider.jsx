import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScrollProvider({ children }) {
    // Use Lenis for smooth scrolling.
    const lenisRef = useRef(null);

    useEffect(() => {
        const lenis = new Lenis({
                                    duration: 1.05,
                                    smoothWheel: true,
                                    wheelMultiplier: 0.9,
                                    touchMultiplier: 1.1,
                                    easing: (t) => 1 - Math.pow(1 - t, 4),
                                });

        lenisRef.current = lenis;

        // Update ScrollTrigger whenever Lenis scrolls.
        const onScroll = () => {
            ScrollTrigger.update();
        };

        lenis.on("scroll", onScroll);

        // Animation frame loop.
        const update = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);

        // Cleanup on unmount.
        return () => {
            lenis.off("scroll", onScroll);
            gsap.ticker.remove(update);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    // Refresh ScrollTrigger after fonts finish loading.
    useEffect(() => {
        let cancelled = false;

        document.fonts.ready.then(() => {
            if (!cancelled) {
                ScrollTrigger.refresh(true);
            }
        });

        return () => {
            cancelled = true;
        };
    }, []);

    // Adds smooth scrolling behavior to wrapped components.
    return children;
}