import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// Wrap the last section of main in the referenced panel and render the footer after main.
export default function useFooterTakeover({ sectionRef, footerRef }) {
    useGSAP(() => {
        const panel = sectionRef?.current;
        const content = panel?.firstElementChild;
        const footer = footerRef.current;
        if (!content || !footer) return;

        panel.classList.add("footer-takeover-panel");
        const media = gsap.matchMedia();
        media.add("(width < 31.3125rem) and (prefers-reduced-motion: no-preference)", () => {
            const answers = Array.from(content.querySelectorAll("[data-takeover-answer]"));
            // One answer can be open. Reserve its space before the sticky pin begins.
            const measure = () => {
                const openHeight = answers.reduce((sum, answer) => sum + answer.getBoundingClientRect().height, 0);
                const tallest = Math.max(0, ...answers.map(answer => answer.firstElementChild.offsetHeight));
                const height = Math.ceil(content.getBoundingClientRect().height - openHeight + tallest);
                panel.style.setProperty("--takeover-height", `${height}px`);
            };
            measure();
            const observer = new ResizeObserver(measure);
            observer.observe(content);
            answers.forEach(answer => observer.observe(answer.firstElementChild));
            return () => {
                observer.disconnect();
                panel.style.removeProperty("--takeover-height");
            };
        });
        media.add("(min-width: 31.3125rem) and (prefers-reduced-motion: no-preference)", () => {
            let pendingMeasurement = false;
            let timer;
            function measureWhenAboveFooter() {
                if (!pendingMeasurement || footer.getBoundingClientRect().top < window.innerHeight - 1) return;
                pendingMeasurement = false;
                takeover.scrollTrigger.refresh();
            }
            const takeover = gsap.to(content, {
                y: () => -Math.min(window.innerHeight * 0.05, 48),
                ease: "none",
                scrollTrigger: {
                    trigger: panel,
                    start: "bottom bottom",
                    endTrigger: footer,
                    end: "top top",
                    pin: panel,
                    pinType: "transform",
                    pinSpacing: false,
                    scrub: true,
                    invalidateOnRefresh: true,
                    onLeaveBack: () => {
                        clearTimeout(timer);
                        timer = setTimeout(measureWhenAboveFooter, 0);
                    },
                },
            });

            // Keep the current pin and spacer while the footer covers the FAQ.
            // Apply the new accordion height once the reader scrolls back above it.
            const observer = new ResizeObserver(() => {
                pendingMeasurement = true;
                clearTimeout(timer);
                timer = setTimeout(measureWhenAboveFooter, 80);
            });
            observer.observe(content);
            return () => {
                clearTimeout(timer);
                observer.disconnect();
            };
        });
        return () => {
            media.revert();
            panel.classList.remove("footer-takeover-panel");
        };
    }, { scope: footerRef, dependencies: [sectionRef, footerRef], revertOnUpdate: true });
}
