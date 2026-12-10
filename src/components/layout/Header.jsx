import NavBar from "./NavBar.jsx";
import HeroSection from "../sections/hero/HeaderSection.jsx";
import { forwardRef, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Header = forwardRef(({ playHeroEntrance, videoSectionRef }, ref) => {
    const compactNavigationRef = useRef(null);

    useGSAP(() => {
        const compactNavigation = compactNavigationRef.current;
        const menu = compactNavigation.querySelector("[data-compact-menu]");
        const register = compactNavigation.querySelector("[data-compact-register]");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const hiddenY = 102;
        let visible = false;
        let initialized = false;
        let tween;

        compactNavigation.inert = true;
        gsap.set([menu, register], { yPercent: hiddenY });

        function syncCompactNavigation(trigger) {
            // Keep the compact controls visible a little longer on the way back up.
            const buffer = Math.min(64, window.innerHeight * 0.1);
            const threshold = trigger.start + (visible ? 0 : buffer);
            const shouldShow = trigger.scroll() > threshold;
            if (shouldShow === visible) return;

            visible = shouldShow;
            compactNavigation.inert = !visible;
            tween?.kill();

            const buttons = visible ? [menu, register] : [register, menu];
            const yPercent = visible ? 0 : hiddenY;
            if (!initialized || reducedMotion.matches) {
                gsap.set(buttons, { yPercent });
                return;
            }

            tween = gsap.to(buttons, {
                yPercent,
                duration: visible ? 0.9 : 0.85,
                ease: "power4.out",
                stagger: visible ? 0.1 : 0.06,
            });
        }

        const trigger = ScrollTrigger.create({
            trigger: videoSectionRef.current,
            start: "clamp(top 20%)",
            end: "max",
            onUpdate: syncCompactNavigation,
            onRefresh: syncCompactNavigation,
        });

        syncCompactNavigation(trigger);
        initialized = true;

        return () => {
            tween?.kill();
            trigger.kill();
        };
    });

    return (
        <header ref={ref} className="relative w-full bg-white">
            <NavBar compactNavigationRef={compactNavigationRef} />
            <HeroSection playEntrance={playHeroEntrance} videoSectionRef={videoSectionRef} />
        </header>
    );
});

Header.displayName = "Header";
export default Header;
