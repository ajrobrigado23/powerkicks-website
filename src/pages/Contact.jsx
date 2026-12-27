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
        media.add("(prefers-reduced-motion: no-preference)", (context) => {
            const paragraphs = pageRef.current.querySelectorAll("[data-contact-copy]");
            const startedAt = performance.now();
            let active = true;

            // Split only after the font used for line measurement is available.
            gsap.set(paragraphs, { visibility: "hidden" });
            document.fonts.load('300 1em "General Sans"').then(() => {
                if (!active) return;
                context.add(() => {
                    const copy = SplitText.create(paragraphs, { type: "lines", mask: "lines" });
                    gsap.set(paragraphs, { clearProps: "visibility" });
                    gsap.from(copy.lines, {
                        yPercent: 105,
                        duration: 0.8,
                        ease: "power4.out",
                        delay: Math.max(0, 0.12 - (performance.now() - startedAt) / 1000),
                        stagger: 0.055,
                        onComplete: () => copy.revert(),
                    });
                });
            }).catch(() => {
                if (active) gsap.set(paragraphs, { clearProps: "visibility" });
            });

            gsap.timeline({ defaults: { duration: 0.8, ease: "power4.out" } })
                .from(".nav-text-inner, .nav-button-inner, [aria-label='Toggle menu'] > span", {
                    yPercent: 110, stagger: 0.04,
                }, 0)
                .from("h2", { yPercent: 35, opacity: 0, stagger: index => Math.max(0, index - 1) * 0.12 }, 0.06)
                .from("address p", { yPercent: 35, opacity: 0, stagger: 0.055 }, 0.12)
                .from("#contact-title > span", { yPercent: 110 }, 0.32)
                .from("[data-contact-credits] p", { yPercent: 35, opacity: 0, stagger: 0.055 }, 0.4);

            return () => { active = false; };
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
