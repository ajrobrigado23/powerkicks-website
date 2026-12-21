import NavBar from "../components/layout/NavBar.jsx";
import ScheduleHero from "../components/sections/schedule/ScheduleHero.jsx";
import ScheduleBranchCards from "../components/sections/schedule/ScheduleBranchCards.jsx";
import SiteFooter from "../components/layout/SiteFooter.jsx";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import useCompactNavbar from "../hooks/useCompactNavbar.js";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Schedule({ playHeroEntrance }) {

    const headerRef = useRef(null);
    const marqueeRef = useRef(null);
    const compactNavigationRef = useCompactNavbar(marqueeRef, () => Math.min(500, ScrollTrigger.maxScroll(window) / 2));

    useGSAP(() => {
        if (!playHeroEntrance) return;
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const copy = SplitText.create(headerRef.current.querySelectorAll("[data-schedule-copy] p"), {
                type: "lines",
                mask: "lines",
            });
            gsap.timeline({ defaults: { duration: 0.8, ease: "power4.out" } })
                .from(".nav-text-inner, .nav-button-inner", { yPercent: 110, stagger: 0.04 }, 0)
                .from("[data-schedule-label]", { yPercent: 35, opacity: 0 }, 0.06)
                .from(copy.lines, { yPercent: 105, stagger: 0.055, onComplete: () => copy.revert() }, 0.12)
                .from("[data-marquee-entrance]", { yPercent: 100 }, 0.22);
            return () => copy.revert();
        }, headerRef);
        return () => media.revert();
    }, { scope: headerRef, dependencies: [playHeroEntrance], revertOnUpdate: true });

    return (
        <div className="min-h-screen bg-black">
            <header ref={headerRef} className="relative w-full">
                <NavBar compactNavigationRef={compactNavigationRef} animateOnMount={false} isBlack lightRegister />
                <ScheduleHero marqueeRef={marqueeRef} />
            </header>

            <main className="schedule-main">
                <ScheduleBranchCards />
            </main>

            <SiteFooter theme="dark" />
        </div>
    );
}
