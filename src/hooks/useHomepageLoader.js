import { useCallback, useEffect, useState } from "react";

const MIN_INTRO_MS = 1250;

export default function useHomepageLoader(headerRef) {
    const [deadline] = useState(() => {
        const value = Number(document.documentElement.dataset.homeLoaderDeadline);
        return value > performance.now() ? value : null;
    });
    const [phase, setPhase] = useState(deadline ? "loading" : "done");

    useEffect(() => {
        delete document.documentElement.dataset.homeLoaderDeadline;
        if (!deadline) return;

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

        const poster = headerRef.current?.querySelector("img[data-hero-poster]");

        // Reveal after the intro has been visible and the poster has loaded or failed.
        Promise.allSettled([introVisible, poster?.decode()]).then(reveal);

        return stopWaiting;
    }, [deadline, headerRef]);

    const startFade = useCallback(() => setPhase("fading"), []);
    const finishExit = useCallback(() => setPhase("done"), []);

    return { phase, startFade, finishExit };
}
