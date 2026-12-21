import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollRevealText({ as: Tag = "p",
                                             className,
                                             children,
                                             start = "top 80%" }) {
    const textRef = useRef(null);

    useGSAP(() => {
        const text = textRef.current;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (motion.matches || typeof text.animate !== "function") return;

        let layer;
        let resizeObserver;
        let animations = [];
        let finished = false;
        let trigger;

        function finish() {
            if (finished) return;
            finished = true;
            trigger?.kill();
            resizeObserver?.disconnect();
            animations.forEach((animation) => animation.cancel());
            layer?.remove();
            text.style.removeProperty("opacity");
            motion.removeEventListener("change", onMotionChange);
            text.removeEventListener("focusin", finish);
        }

        function onMotionChange(event) {
            if (event.matches) finish();
        }

        async function play() {
            await document.fonts.ready;
            if (finished) return;

            const container = text.parentElement;
            const { top, width, height } = container.getBoundingClientRect();
            // An inline span has one rendered box per line, including lines with styled text.
            const centers = [...new Set(Array.from(text.getClientRects(), (rect) => rect.top + rect.height / 2))];
            centers.sort((first, second) => first - second);
            const edges = [0, ...centers.slice(1).map((center, index) => (centers[index] + center) / 2 - top), height];

            // The original text stays in flow while each mask shows a slice of the same layout.
            const copy = text.cloneNode(true);
            copy.style.removeProperty("opacity");
            layer = document.createElement("span");
            layer.className = "pointer-events-none absolute inset-0 block select-none";
            layer.setAttribute("aria-hidden", "true");
            layer.inert = true;
            container.append(layer);

            animations = centers.map((_, index) => {
                const lineTop = edges[index];
                const lineBottom = edges[index + 1];
                const lineHeight = lineBottom - lineTop;
                const mask = document.createElement("span");
                mask.className = "absolute inset-x-0 block overflow-clip";
                mask.style.top = `${lineTop}px`;
                mask.style.height = `${lineHeight}px`;

                const snapshot = document.createElement("span");
                snapshot.className = "absolute inset-x-0 block";
                snapshot.style.top = `${-lineTop}px`;
                snapshot.style.clipPath = `inset(${lineTop}px 0 ${height - lineBottom}px)`;
                snapshot.append(copy.cloneNode(true));
                mask.append(snapshot);
                layer.append(mask);

                return snapshot.animate([
                    { transform: `translate3d(0, ${lineHeight}px, 0)` },
                    { transform: "translate3d(0, 0, 0)" },
                ], {
                    delay: index * 62.5,
                    duration: 760,
                    easing: "cubic-bezier(0.16, 0.76, 0.4, 1)",
                    fill: "backwards",
                });
            });
            Promise.allSettled(animations.map((animation) => animation.finished)).then(finish);

            resizeObserver = new ResizeObserver(() => {
                const size = container.getBoundingClientRect();
                if (size.width !== width || size.height !== height) finish();
            });
            resizeObserver.observe(container);
        }

        text.style.opacity = "0";
        motion.addEventListener("change", onMotionChange);
        text.addEventListener("focusin", finish);
        trigger = ScrollTrigger.create({ trigger: text, start, once: true, onEnter: play });

        return finish;
    }, { scope: textRef, dependencies: [Tag, start], revertOnUpdate: true });

    return (
        <Tag className={className}>
            <span className="relative block">
                <span ref={textRef}>{children}</span>
            </span>
        </Tag>
    );
}
