import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import gsap from "gsap";

export default function usePageTransition(loaderDone, lenisRef) {
    const location = useLocation();
    const navigationType = useNavigationType();
    const [displayed, setDisplayed] = useState(location);
    const [stage, setStage] = useState("idle");
    const overlay = useRef(null);
    const content = useRef(null);
    const current = useRef(location);
    const positions = useRef(new Map());
    const pending = useRef(null);

    useLayoutEffect(() => {
        const previous = history.scrollRestoration;
        history.scrollRestoration = "manual";
        return () => { history.scrollRestoration = previous; };
    }, []);

    useLayoutEffect(() => {
        const layer = overlay.current;
        if (current.current === location && !pending.current) return;

        const outgoing = current.current;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const animate = loaderDone && !reduced && outgoing.pathname !== location.pathname;
        const restore = navigationType === "POP" ? positions.current.get(location.key) : null;
        pending.current = { location, animate, restore, reset: outgoing.pathname !== location.pathname };
        if (outgoing.key !== location.key && content.current) {
            positions.current.set(outgoing.key, {
                y: window.scrollY,
                column: content.current.querySelector("[data-route-scroll]")?.scrollTop ?? 0,
            });
        }

        function swap() {
            current.current = location;
            setStage(outgoing.pathname === location.pathname ? "updating" : "waiting");
            setDisplayed(location);
        }

        if (animate) {
            gsap.to(layer, {
                opacity: 1,
                duration: 0.2,
                ease: "power1.inOut",
                onStart: () => setStage("covering"),
                onComplete: swap,
            });
        } else {
            gsap.set(layer, { opacity: 0 });
            queueMicrotask(() => {
                if (pending.current?.location === location) swap();
            });
        }
        return () => { gsap.killTweensOf(layer); };
    }, [location, loaderDone, navigationType]);

    const onReady = useCallback(() => {
        const request = pending.current;
        if (!request || request.location !== displayed || location !== displayed) return;
        if (stage !== "waiting" && stage !== "updating") return;
        pending.current = null;
        const target = document.getElementById(displayed.hash.slice(1));
        if (request.restore || request.reset || target) {
            const y = request.restore?.y ?? (target ? target.getBoundingClientRect().top + window.scrollY : 0);
            const lenis = lenisRef.current;
            if (lenis) {
                lenis.resize();
                lenis.scrollTo(y, { immediate: true, force: true });
            } else {
                window.scrollTo(0, y);
            }
            const column = content.current?.querySelector("[data-route-scroll]");
            if (column && request.restore) column.scrollTop = request.restore.column;
        }
        setStage(request.animate ? "revealing" : "idle");
        if (request.animate) {
            gsap.to(overlay.current, {
                opacity: 0, duration: 0.3, ease: "power1.out", onComplete: () => setStage("idle"),
            });
        }
        if (request.reset) {
            content.current?.removeAttribute("inert");
            content.current?.focus({ preventScroll: true });
        }
    }, [displayed, location, stage, lenisRef]);

    return { displayed, stage, overlay, content, onReady };
}
