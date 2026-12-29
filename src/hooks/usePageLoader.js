import { useCallback, useEffect, useRef, useState } from "react";

const MIN_HOLD_AFTER_ENTRANCE_MS = 450;

export default function usePageLoader(routeElement) {
    const [deadline] = useState(() => {
        const value = Number(document.documentElement.dataset.pageLoaderDeadline);
        return value > performance.now() ? value : null;
    });
    const [phase, setPhase] = useState(deadline ? "loading" : "done");

    const finished = useRef(false);

    const [intro] = useState(() => {
        let markComplete;
        const completed = new Promise((resolve) => { markComplete = resolve; });
        return { completed, markComplete };
    });

    useEffect(() => {
        delete document.documentElement.dataset.pageLoaderDeadline;
        if (finished.current || !deadline || !routeElement) return;

        const maxWait = Math.max(0, deadline - performance.now());
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const listeners = new AbortController();
        let waiting = true;
        let introTimer;
        const introVisible = reducedMotion ? Promise.resolve() : intro.completed.then((completedAt) => {
            if (!waiting) return;
            return new Promise((resolve) => {
                introTimer = window.setTimeout(resolve, Math.max(0, completedAt + MIN_HOLD_AFTER_ENTRANCE_MS - performance.now()));
            });
        });
        const deadlineTimer = window.setTimeout(reveal, maxWait);

        function stopWaiting() {
            waiting = false;
            listeners.abort();
            window.clearTimeout(introTimer);
            window.clearTimeout(deadlineTimer);
        }

        function reveal() {
            if (!waiting) return;
            stopWaiting();
            setPhase("exiting");
        }

        const poster = routeElement.querySelector('img[data-hero-poster], [data-marquee-entrance] img, img[fetchpriority="high"], img[loading="eager"]');

        const video = routeElement.querySelector("video[data-hero-video]");
        const videoReady = new Promise((resolve) => {
            if (!video || reducedMotion || video.error || video.readyState >= video.HAVE_FUTURE_DATA) {
                resolve();
                return;
            }

            const options = { once: true, signal: listeners.signal };
            video.addEventListener("canplay", resolve, options);
            video.addEventListener("error", resolve, options);
        });

        Promise.allSettled([introVisible, poster?.decode(), videoReady]).then(reveal);

        return stopWaiting;
    }, [deadline, routeElement, intro]);

    const startFade = useCallback(() => setPhase("fading"), []);
    const finishExit = useCallback(() => {
        finished.current = true;
        setPhase("done");
    }, []);

    return { phase, markEntranceComplete: intro.markComplete, startFade, finishExit };
}
