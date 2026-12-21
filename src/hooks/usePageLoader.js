import { useCallback, useEffect, useState } from "react";

const MIN_INTRO_MS = 1250;

export default function usePageLoader(routeElement) {
    const [deadline] = useState(() => {
        const value = Number(document.documentElement.dataset.pageLoaderDeadline);
        return value > performance.now() ? value : null;
    });
    const [phase, setPhase] = useState(deadline ? "loading" : "done");

    useEffect(() => {
        delete document.documentElement.dataset.pageLoaderDeadline;
        if (!deadline || !routeElement) return;

        const maxWait = Math.max(0, deadline - performance.now());
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const minWait = reducedMotion ? 0 : Math.min(MIN_INTRO_MS, maxWait);

        let waiting = true;
        let introTimer;
        const introVisible = new Promise((resolve) => {
            introTimer = window.setTimeout(resolve, minWait);
        });
        const deadlineTimer = window.setTimeout(reveal, maxWait);

        function stopWaiting() {
            waiting = false;
            window.clearTimeout(introTimer);
            window.clearTimeout(deadlineTimer);
        }

        function reveal() {
            if (!waiting) return;
            stopWaiting();
            setPhase("exiting");
        }

        const poster = routeElement.querySelector('img[data-hero-poster], [data-marquee-entrance] img, img[fetchpriority="high"], img[loading="eager"]');

        // Reveal after the intro has been visible and the poster has loaded or failed.
        Promise.allSettled([introVisible, poster?.decode()]).then(reveal);

        return stopWaiting;
    }, [deadline, routeElement]);

    const startFade = useCallback(() => setPhase("fading"), []);
    const finishExit = useCallback(() => setPhase("done"), []);

    return { phase, startFade, finishExit };
}
