import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import ContactHero from "../components/sections/contact/ContactHero.jsx";
import NavBar from "../components/layout/NavBar.jsx";

export default function Contact({ playHeroEntrance }) {
    const pageRef = useRef(null);

    useGSAP(() => {
        if (!playHeroEntrance) return;

        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const copy = SplitText.create(pageRef.current.querySelectorAll("[data-contact-copy]"), {
                type: "lines",
                mask: "lines",
            });

            gsap.timeline({ defaults: { duration: 0.8, ease: "power4.out" } })
                .from(".nav-text-inner, .nav-button-inner, [aria-label='Toggle menu'] > span", {
                    yPercent: 110, stagger: 0.04,
                }, 0)
                .from("h2", { yPercent: 35, opacity: 0, stagger: index => Math.max(0, index - 1) * 0.12 }, 0.06)
                .from("address p", { yPercent: 35, opacity: 0, stagger: 0.055 }, 0.12)
                .from(copy.lines, { yPercent: 105, stagger: 0.055, onComplete: () => copy.revert() }, 0.12)
                .from("#contact-title > span", { yPercent: 110 }, 0.32)
                .from("[data-contact-credits] p", { yPercent: 35, opacity: 0, stagger: 0.055 }, 0.4);

            return () => copy.revert();
        }, pageRef);
        return () => media.revert();
    }, { scope: pageRef, dependencies: [playHeroEntrance], revertOnUpdate: true });

    return (
        <div ref={pageRef} className="min-h-dvh bg-black text-white">
            <NavBar isBlack lightRegister animateOnMount={false} />
            <main>
                <ContactHero />
            </main>
        </div>
    );
}
