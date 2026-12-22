import NavBar from "./NavBar.jsx";
import HeroSection from "../sections/hero/HeaderSection.jsx";
import { forwardRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import useCompactNavbar from "../../hooks/useCompactNavbar.js";
import { SplitText } from "gsap/SplitText";

const revealKeyframes = [
    { transform: "translate3d(0, calc(100% + 8px), 0)" },
    { transform: "translate3d(0, 0, 0)" },
];
const revealTiming = { duration: 1000, easing: "cubic-bezier(0.16, 1, 0.35, 1)", fill: "backwards" };

const Header = forwardRef(({ playHeroEntrance, playVideo, videoSectionRef }, ref) => {
    const compactNavigationRef = useCompactNavbar(videoSectionRef);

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

    return (
        <header ref={ref} className="relative w-full bg-white">
            <NavBar animateOnMount={false} compactNavigationRef={compactNavigationRef} />
            <HeroSection playVideo={playVideo} videoSectionRef={videoSectionRef} />
        </header>
    );
});

Header.displayName = "Header";
export default Header;
