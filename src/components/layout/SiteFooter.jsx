import { useRef } from "react";
import { Link } from "react-router-dom";
import useFooterTakeover from "../../hooks/useFooterTakeover.js";
import { MENU_ITEMS } from "../../data/navigation.js";
import { privacy, terms } from "../../data/footer.js";
import SlideUpText from "../animations/SlideUpText.jsx";
import ScrollRevealText from "../animations/ScrollRevealText.jsx";

const pages = [{ label: "Home", to: "/" }, ...MENU_ITEMS.slice(0, 4)];

const socials = [
    { label: "Facebook", href: "https://www.facebook.com/powerkickstaekwondo/" },
    { label: "Instagram", href: "https://www.instagram.com/powerkickstkd/" },
    { label: "TikTok", href: "https://www.tiktok.com/@powerkicks_taekwondo" },
];


const linksClass = "grid justify-items-start gap-2 text-[clamp(1.125rem,1.6vw,1.75rem)] font-semibold uppercase";
const footerGridClass = "grid grid-cols-2 gap-x-6 px-page-gutter desktop:grid-cols-[1fr_1.15fr_2fr] desktop:gap-x-10";

export default function SiteFooter({ theme = "light", sectionRef }) {
    const footerRef = useRef(null);

    const headingClass = `mb-4 text-[0.65rem] desktop:mb-6 ${
        theme === "light" ? "font-semibold" : "font-medium"
    }`;

    useFooterTakeover({ sectionRef, footerRef });

    return (
        <footer ref={footerRef} className={`relative z-10 min-h-dvh overflow-clip ${theme === "dark" ? "bg-black text-white font-light" : "bg-white text-black"}`}>
            <div className="pt-[clamp(2.5rem,4vw,5rem)] pb-2">
                <div className={`${footerGridClass} gap-y-10`}>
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
                                <p><span className="font-semibold" aria-hidden="true">A</span>:
                                    <span className="sr-only"> Address: </span>
                                    {" "}NIA Road, 210 Bucandala III, Imus, Cavite (near Imus National High School)
                                </p>
                                <p><span className="font-semibold" aria-hidden="true">E</span>:
                                    <a className="break-words hover:underline" href="mailto:powerkickstkd2018@gmail.com">
                                        {" "}powerkickstkd2018@gmail.com
                                    </a>
                                </p>
                                <p><span className="font-semibold" aria-hidden="true">H</span>:
                                    {" "}Monday to Friday, 8:30am - 5:00pm
                                </p>
                            </address>
                        </section>
                        <section className="pt-8">
                            <h2 className={headingClass}>Terms of Service</h2>
                            <ScrollRevealText>{terms}</ScrollRevealText>
                        </section>
                        <section className="pt-8">
                            <h2 className={headingClass}>Privacy Policy</h2>
                            <ScrollRevealText>{privacy}</ScrollRevealText>
                        </section>
                    </div>
                </div>
                <div className="@container mt-20 tablet:mt-[clamp(3rem,7vw,8rem)]">
                    <p className="-translate-x-[0.05em] text-[16.16cqw] leading-none font-semibold tracking-[-0.055em]">POWERKICKS</p>
                </div>
                <div className={`${footerGridClass} items-end gap-y-2 text-[0.50rem] font-medium uppercase max-phone:mt-6 max-phone:gap-x-2 max-phone:text-[0.4375rem] tablet:mt-6 tablet:font-semibold tablet:text-xs`}>
                    <p className="col-span-full max-phone:col-span-1 phone:mt-6 tablet:mt-0 desktop:col-span-1">© {new Date().getFullYear()} Powerkicks, All rights reserved</p>

                    <div className="col-span-full flex flex-wrap items-end justify-between gap-x-6 gap-y-2 max-phone:col-span-1 desktop:col-start-3 desktop:col-span-1">
                        <button
                            type="button"
                            aria-label="Back to top"
                            className="uppercase focus-visible:outline-offset-4 max-phone:hidden"
                            onClick={() => window.scrollTo({
                                top: 0,
                                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                            })}
                        >
                            <SlideUpText>Back to top</SlideUpText>
                        </button>
                        <p className="ms-auto text-end">Design &amp; Development by Albert Robrigado</p>
                    </div>
                </div>

            </div>

        </footer>
    );
}
