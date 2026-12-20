import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function useCompactNavbar(triggerRef, start = "clamp(top 20%)") {
    const compactNavigationRef = useRef(null);

    useGSAP(() => {
        const compactNavigation = compactNavigationRef.current;
        const fullNavigation = compactNavigation.previousElementSibling;
        const menu = compactNavigation.querySelector("[data-compact-menu]");
        const register = compactNavigation.querySelector("[data-compact-register]");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const hiddenY = 102;
        let visible = false;
        let initialized = false;
        let tween;

        compactNavigation.inert = true;
        gsap.set([menu, register], { yPercent: hiddenY });

        function restoreFullNavigation() {
            fullNavigation.style.visibility = "";
            fullNavigation.inert = false;
        }

        function syncCompactNavigation(trigger) {
            // Keep the compact controls visible a little longer on the way back up.
            const buffer = Math.min(64, window.innerHeight * 0.1);
            const threshold = trigger.start + (visible ? 0 : buffer);
            const fullNavOnScreen = fullNavigation.getBoundingClientRect().bottom > 0;
            const shouldShow = !fullNavOnScreen && trigger.scroll() > threshold;
            if (shouldShow === visible) return;

            visible = shouldShow;
            compactNavigation.inert = !visible;
            tween?.kill();
            if (visible) {
                fullNavigation.style.visibility = "hidden";
                fullNavigation.inert = true;
            }

            const buttons = visible ? [menu, register] : [register, menu];
            const yPercent = visible ? 0 : hiddenY;
            if (!initialized || reducedMotion.matches) {
                gsap.set(buttons, { yPercent });
                if (!visible) restoreFullNavigation();
                return;
            }

            tween = gsap.to(buttons, {
                yPercent,
                duration: visible ? 0.9 : 0.85,
                ease: "power4.out",
                stagger: visible ? 0.1 : 0.06,
                onComplete: visible ? undefined : restoreFullNavigation,
            });
        }

        const trigger = ScrollTrigger.create({
            trigger: triggerRef.current,
            start,
            end: "max",
            onUpdate: syncCompactNavigation,
            onRefresh: syncCompactNavigation,
        });

        syncCompactNavigation(trigger);
        initialized = true;

        return () => {
            tween?.kill();
            trigger.kill();
            restoreFullNavigation();
        };
    });

    return compactNavigationRef;
}
