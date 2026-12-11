import NavBar from "./NavBar.jsx";
import HeroSection from "../sections/hero/HeaderSection.jsx";
import { forwardRef, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

const revealKeyframes = [
    { transform: "translate3d(0, calc(100% + 8px), 0)" },
    { transform: "translate3d(0, 0, 0)" },
];
const revealTiming = { duration: 1000, easing: "cubic-bezier(0.16, 1, 0.35, 1)", fill: "backwards" };

const Header = forwardRef(({ playHeroEntrance, videoSectionRef }, ref) => {
    const compactNavigationRef = useRef(null);

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        if (!playHeroEntrance) {
            gsap.set(".nav-text-inner, .nav-button-inner, .hero-reveal-line, .hero-reveal-copy, .hero-reveal-cta", {
                visibility: "hidden",
            });
            return;
        }

        const header = ref.current;
        const copy = SplitText.create(header.querySelector(".hero-reveal-copy"), {
            type: "lines",
            mask: "lines",
            tag: "span",
            // Preserve the nonbreaking space in “the discipline” when measuring lines.
            reduceWhiteSpace: false,
        });
        gsap.set([...copy.masks, ...copy.lines], { display: "block" });

        function reveal(elements, delay, stagger = 0) {
            return Array.from(elements, (element, index) => element.animate(revealKeyframes, {
                ...revealTiming,
                delay: delay + index * stagger,
            }));
        }

        const copyAnimations = reveal(copy.lines, 95, 70);
        const animations = [
            ...reveal(header.querySelectorAll(".hero-reveal-line"), 0, 80),
            ...reveal(header.querySelectorAll(".nav-text-inner"), 65, 62.5),
            ...reveal(header.querySelectorAll(".hero-reveal-cta, .nav-button-inner"), 280),
            ...copyAnimations,
        ];
        Promise.allSettled(copyAnimations.map((animation) => animation.finished)).then(() => copy.revert());

        return () => {
            animations.forEach((animation) => animation.cancel());
            copy.revert();
        };
    }, { scope: ref, dependencies: [playHeroEntrance], revertOnUpdate: true });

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
            <NavBar animateOnMount={false} compactNavigationRef={compactNavigationRef} />
            <HeroSection videoSectionRef={videoSectionRef} />
        </header>
    );
});

Header.displayName = "Header";
export default Header;
