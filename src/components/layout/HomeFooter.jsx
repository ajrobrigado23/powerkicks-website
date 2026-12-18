import { useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MENU_ITEMS } from "../../data/navigation.js";
import { privacy, terms } from "../../data/footer.js";
import SlideUpText from "../animations/SlideUpText.jsx";

const pages = [{ label: "Home", to: "/" }, ...MENU_ITEMS.slice(0, 4)];
const socials = [
    { label: "Facebook", href: "https://www.facebook.com/powerkickstaekwondo/" },
    { label: "Instagram", href: "https://www.instagram.com/powerkickstkd/" },
    { label: "TikTok", href: "https://www.tiktok.com/@powerkicks_taekwondo" },
];
const headingClass = "mb-4 text-sm font-semibold desktop:mb-6";
const linksClass = "grid justify-items-start gap-2 text-[clamp(1.125rem,1.6vw,1.75rem)] font-semibold uppercase";

export default function HomeFooter({ faqPanelRef }) {
    const footerRef = useRef(null);

    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const panel = faqPanelRef.current;
            const faq = panel.firstElementChild;
            const takeover = gsap.to(faq, {
                y: () => -Math.min(window.innerHeight * 0.05, 48),
                ease: "none",
                scrollTrigger: {
                    trigger: panel,
                    start: "bottom bottom",
                    endTrigger: footerRef.current,
                    end: "top top",
                    pin: panel,
                    pinType: "transform",
                    pinSpacing: false,
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });

            // Measure the unpinned FAQ again after its accordion settles.
            let timer;
            const observer = new ResizeObserver(() => {
                clearTimeout(timer);
                timer = setTimeout(() => takeover.scrollTrigger.refresh(), 80);
            });
            observer.observe(faq);
            return () => {
                clearTimeout(timer);
                observer.disconnect();
            };
        });
        return () => media.revert();
    }, { scope: footerRef });

    return (
        <footer ref={footerRef} className="relative z-10 min-h-dvh overflow-clip bg-white text-black">
            <div className="pt-[clamp(2.5rem,4vw,5rem)] pb-5">
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-page-gutter desktop:grid-cols-[1fr_1.15fr_2fr] desktop:gap-x-10">
                    <section>
                        <h2 className={headingClass}>Social Media</h2>
                        <ul className={linksClass}>
                            {socials.map(({ label, href }) => (
                                <li key={label}>
                                    <a href={href} aria-label={label}>
                                        <SlideUpText>{label}</SlideUpText>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <nav aria-label="Footer navigation">
                        <h2 className={headingClass}>Navigation</h2>
                        <ul className={linksClass}>
                            {pages.map(({ label, to, href }) => (
                                <li key={label}>
                                    <Link to={to ?? href} aria-label={label}>
                                        <SlideUpText>{label}</SlideUpText>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="col-span-full grid gap-8 text-[clamp(1rem,1.15vw,1.25rem)] leading-relaxed desktop:col-span-1">
                        <section>
                            <h2 className={headingClass}>Information</h2>
                            <address className="grid gap-1 not-italic">
                                <p><b aria-hidden="true">A: </b><span className="sr-only"> Address: </span>NIA Road, 210 Bucandala III, Imus, Cavite (near Imus National High School)</p>
                                <p><b aria-hidden="true">E: </b><a className="break-words hover:underline" href="mailto:powerkickstkd2018@gmail.com">powerkickstkd2018@gmail.com</a></p>
                                <p><b aria-hidden="true">H: </b> Monday to Friday, 8:30am - 5:00pm</p>
                            </address>
                        </section>
                        <section className="pt-8">
                            <h2 className={headingClass}>Terms of Service</h2>
                            <p>{terms}</p>
                        </section>
                        <section className="pt-8">
                            <h2 className={headingClass}>Privacy Policy</h2>
                            <p>{privacy}</p>
                        </section>
                    </div>
                </div>
                <div className="@container mt-[clamp(3rem,7vw,8rem)]">
                    <p className="-translate-x-[0.05em] text-[16.16cqw] leading-none font-semibold tracking-[-0.055em]">POWERKICKS</p>
                </div>
                <div className="mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1 px-page-gutter text-xs font-medium">
                    <p>Made &amp; Curated By Albert Robrigado</p>
                    <p>© {new Date().getFullYear()} Powerkicks, All rights reserved</p>
                </div>
            </div>
        </footer>
    );
}
